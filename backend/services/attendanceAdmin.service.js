const mongoose = require('mongoose');
const AttendanceTeacher = require('../models/AttendanceTeacher.model');
const AttendanceRecord = require('../models/AttendanceRecord.model');
const AttendanceCorrectionRequest = require('../models/AttendanceCorrectionRequest.model');
const LeaveRequest = require('../models/LeaveRequest.model');
const AttendanceAuditLog = require('../models/AttendanceAuditLog.model');
const AttendanceSettings = require('../models/AttendanceSettings.model');
const ApiError = require('../utils/ApiError');
const {
  getKarachiDateString,
  getKarachiTimeParts,
  isLateCheckIn,
  isEarlyDeparture,
  buildKarachiDateTime,
  expandDateRange,
  getMonthDateBounds,
  formatTimePKT,
} = require('../utils/attendanceTime');
const { getOrInitSettings } = require('./attendanceSettings.service');

const getSafeAdminSettings = async () => {
  if (mongoose.connection.readyState === 1 || Boolean(AttendanceSettings.findOne?.mock)) {
    try {
      return await getOrInitSettings();
    } catch {
      // Fallback to defaults if isolated test environment doesn't mock settings
    }
  }
  return {
    expectedArrivalTime: '15:00',
    lateThresholdTime: '16:00',
    expectedDepartureTime: '19:00',
    timezone: 'Asia/Karachi',
  };
};

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const getDailyAttendanceRows = async ({ date, status, search } = {}) => {
  const targetDate = date || getKarachiDateString(new Date());
  const [teachers, records, approvedLeaves] = await Promise.all([
    AttendanceTeacher.find({ isArchived: false }).sort({ facultyId: 1 }).lean(),
    AttendanceRecord.find({ attendanceDate: targetDate })
      .populate('teacherId', 'facultyId fullName designation photoUrl cropCoordinates isActive isArchived')
      .lean(),
    LeaveRequest.find({
      status: { $in: ['approved', 'cancellation_requested'] },
      startDate: { $lte: targetDate },
      endDate: { $gte: targetDate },
    }).lean(),
  ]);

  const recordByTeacher = new Map();
  for (const rec of records) {
    const tId = rec.teacherId?._id ? rec.teacherId._id.toString() : rec.teacherId?.toString();
    if (tId) recordByTeacher.set(tId, rec);
  }

  const leaveByTeacher = new Map();
  for (const lv of approvedLeaves) {
    leaveByTeacher.set(lv.teacherId.toString(), lv);
  }

  // Include archived teachers only if they already have an AttendanceRecord on targetDate
  const mergedTeachers = [...teachers];
  const seenIds = new Set(teachers.map((t) => t._id.toString()));
  for (const rec of records) {
    if (rec.teacherId && typeof rec.teacherId === 'object') {
      const idStr = rec.teacherId._id.toString();
      if (!seenIds.has(idStr)) {
        mergedTeachers.push(rec.teacherId);
        seenIds.add(idStr);
      }
    }
  }

  let rows = mergedTeachers.map((teacher) => {
    const idStr = teacher._id.toString();
    const rec = recordByTeacher.get(idStr) || null;
    const lv = leaveByTeacher.get(idStr) || null;

    let effectiveStatus = rec?.status || 'not_checked_in';
    if (lv && (!rec || !rec.checkInAt)) {
      effectiveStatus = 'on_leave';
    }

    const missingDeparture = Boolean(
      rec?.missingDeparture ||
        (rec?.checkInAt &&
          !rec?.checkOutAt &&
          ['present', 'late'].includes(effectiveStatus))
    );

    return {
      teacherId: idStr,
      facultyId: teacher.facultyId,
      fullName: teacher.fullName,
      designation: teacher.designation,
      photoUrl: teacher.photoUrl || '',
      ...(teacher.cropCoordinates && typeof teacher.cropCoordinates.bgY === 'number'
        ? { cropCoordinates: teacher.cropCoordinates }
        : {}),
      isActive: teacher.isActive,
      isArchived: Boolean(teacher.isArchived),
      attendanceDate: targetDate,
      recordId: rec?._id?.toString() || null,
      status: effectiveStatus,
      checkInAt: rec?.checkInAt || null,
      checkInLabel: formatTimePKT(rec?.checkInAt),
      checkOutAt: rec?.checkOutAt || null,
      checkOutLabel: formatTimePKT(rec?.checkOutAt),
      checkOutStatus: rec?.checkOutStatus || 'pending',
      isEarlyDeparture: Boolean(rec?.isEarlyDeparture),
      missingDeparture,
      workedMinutes: rec?.workedMinutes || 0,
      isCorrected: Boolean(rec?.isCorrected),
      originalSnapshot: rec?.originalSnapshot || null,
      checkInGps: rec?.checkInGps || null,
      checkOutGps: rec?.checkOutGps || null,
      leaveCategory: lv?.category || null,
      adminNote: rec?.adminNote || '',
    };
  });

  if (status && status !== 'all') {
    if (status === 'on_duty') {
      rows = rows.filter(
        (r) => r.checkInAt && !r.checkOutAt && ['present', 'late'].includes(r.status)
      );
    } else if (status === 'not_checked_out' || status === 'missing_departure') {
      rows = rows.filter((r) => r.checkInAt && !r.checkOutAt);
    } else {
      rows = rows.filter((r) => r.status === status);
    }
  }

  if (search && search.trim()) {
    const regex = new RegExp(escapeRegex(search.trim()), 'i');
    rows = rows.filter(
      (r) =>
        regex.test(r.fullName) ||
        regex.test(r.facultyId) ||
        regex.test(r.designation)
    );
  }

  return {
    date: targetDate,
    rows,
  };
};

const getDashboardOverview = async (dateStr) => {
  const now = new Date();
  const timeParts = getKarachiTimeParts(now);
  const targetDate = dateStr || timeParts.dateStr;
  const isToday = targetDate === timeParts.dateStr;
  const pastDepartureWindow = !isToday || timeParts.totalMinutes >= 19 * 60;

  const [daily, settings, pendingCorrections, pendingLeaves, pendingCancellations] =
    await Promise.all([
      getDailyAttendanceRows({ date: targetDate }),
      getOrInitSettings(),
      AttendanceCorrectionRequest.countDocuments({ status: 'pending' }),
      LeaveRequest.countDocuments({ status: 'pending' }),
      LeaveRequest.countDocuments({ status: 'cancellation_requested' }),
    ]);

  const activeRows = daily.rows.filter((r) => !r.isArchived);
  const kpis = {
    totalRegistered: activeRows.filter((r) => r.isActive).length,
    presentToday: daily.rows.filter((r) => r.status === 'present').length,
    lateArrivals: daily.rows.filter((r) => r.status === 'late').length,
    absentConfirmed: daily.rows.filter((r) => r.status === 'absent').length,
    currentlyOnDuty: isToday
      ? daily.rows.filter(
          (r) => r.checkInAt && !r.checkOutAt && ['present', 'late'].includes(r.status)
        ).length
      : 0,
    notCheckedOut: pastDepartureWindow
      ? daily.rows.filter((r) => r.checkInAt && !r.checkOutAt).length
      : 0,
    onApprovedLeave: daily.rows.filter((r) => r.status === 'on_leave').length,
    notCheckedIn: daily.rows.filter((r) => r.status === 'not_checked_in' && r.isActive).length,
  };

  return {
    date: targetDate,
    serverDatePKT: timeParts.dateStr,
    serverTimePKT: timeParts.timeLabel,
    kpis,
    pendingCounts: {
      corrections: pendingCorrections,
      leaves: pendingLeaves,
      cancellations: pendingCancellations,
    },
    settings: settings.toObject(),
  };
};

const getMonthlySummary = async (monthStr) => {
  const todayParts = getKarachiTimeParts(new Date());
  const defaultMonth = todayParts.dateStr.slice(0, 7);
  const bounds = getMonthDateBounds(monthStr || defaultMonth);
  if (!bounds) {
    throw new ApiError(400, 'Month must be in YYYY-MM format.');
  }

  const [teachers, records, approvedLeaves] = await Promise.all([
    AttendanceTeacher.find({ isArchived: false }).sort({ facultyId: 1 }).lean(),
    AttendanceRecord.find({
      attendanceDate: { $gte: bounds.startDate, $lte: bounds.endDate },
    }).lean(),
    LeaveRequest.find({
      status: { $in: ['approved', 'cancellation_requested'] },
      startDate: { $lte: bounds.endDate },
      endDate: { $gte: bounds.startDate },
    }).lean(),
  ]);

  const byTeacher = new Map();
  for (const t of teachers) {
    byTeacher.set(t._id.toString(), {
      teacherId: t._id.toString(),
      facultyId: t.facultyId,
      fullName: t.fullName,
      designation: t.designation,
      photoUrl: t.photoUrl || '',
      ...(t.cropCoordinates && typeof t.cropCoordinates.bgY === 'number'
        ? { cropCoordinates: t.cropCoordinates }
        : {}),
      isActive: t.isActive,
      presentDays: 0,
      lateDays: 0,
      absentDays: 0,
      leaveDays: 0,
      missedCheckOuts: 0,
      earlyDepartures: 0,
      totalWorkedMinutes: 0,
      onTimeRate: 0,
    });
  }

  const recordDateKeySet = new Set();
  for (const rec of records) {
    const key = rec.teacherId.toString();
    const row = byTeacher.get(key);
    if (!row) continue;
    recordDateKeySet.add(`${key}:${rec.attendanceDate}`);

    if (rec.status === 'present') row.presentDays += 1;
    else if (rec.status === 'late') row.lateDays += 1;
    else if (rec.status === 'absent') row.absentDays += 1;
    else if (rec.status === 'on_leave') row.leaveDays += 1;

    if (
      rec.missingDeparture ||
      (rec.checkInAt && !rec.checkOutAt && rec.attendanceDate < todayParts.dateStr)
    ) {
      row.missedCheckOuts += 1;
    }
    if (rec.isEarlyDeparture) row.earlyDepartures += 1;
    row.totalWorkedMinutes += rec.workedMinutes || 0;
  }

  for (const lv of approvedLeaves) {
    const key = lv.teacherId.toString();
    const row = byTeacher.get(key);
    if (!row) continue;
    const dates = expandDateRange(lv.startDate, lv.endDate);
    for (const d of dates) {
      if (d >= bounds.startDate && d <= bounds.endDate && !recordDateKeySet.has(`${key}:${d}`)) {
        row.leaveDays += 1;
        recordDateKeySet.add(`${key}:${d}`);
      }
    }
  }

  const summary = Array.from(byTeacher.values()).map((row) => {
    const attended = row.presentDays + row.lateDays;
    return {
      ...row,
      onTimeRate: attended > 0 ? Math.round((row.presentDays / attended) * 100) : 0,
    };
  });

  return {
    month: bounds.monthStr,
    startDate: bounds.startDate,
    endDate: bounds.endDate,
    summary,
  };
};

const getTeacherHistory = async (teacherId, { from, to } = {}) => {
  const teacher = await AttendanceTeacher.findById(teacherId);
  if (!teacher) {
    throw new ApiError(404, 'Attendance teacher not found.');
  }

  const dateFilter = {};
  if (from) dateFilter.$gte = from;
  if (to) dateFilter.$lte = to;

  const recordQuery = { teacherId: teacher._id };
  if (Object.keys(dateFilter).length > 0) {
    recordQuery.attendanceDate = dateFilter;
  }

  const [records, leaves, corrections] = await Promise.all([
    AttendanceRecord.find(recordQuery).sort({ attendanceDate: -1 }).limit(90).lean(),
    LeaveRequest.find({ teacherId: teacher._id }).sort({ startDate: -1 }).limit(30).lean(),
    AttendanceCorrectionRequest.find({ teacherId: teacher._id })
      .sort({ createdAt: -1 })
      .limit(30)
      .lean(),
  ]);

  return {
    teacher: teacher.toAdminObject(),
    records,
    leaves,
    corrections,
  };
};

const confirmTeacherAbsent = async ({ teacherId, attendanceDate, note }, admin, ipAddress = '') => {
  const teacher = await AttendanceTeacher.findById(teacherId);
  if (!teacher) {
    throw new ApiError(404, 'Teacher not found.');
  }

  const approvedLeave = await LeaveRequest.findOne({
    teacherId: teacher._id,
    status: { $in: ['approved', 'cancellation_requested'] },
    startDate: { $lte: attendanceDate },
    endDate: { $gte: attendanceDate },
  });
  if (approvedLeave) {
    throw new ApiError(400, 'Teacher has an approved leave on this date.');
  }

  let record = await AttendanceRecord.findOne({
    teacherId: teacher._id,
    attendanceDate,
  });

  if (record && record.checkInAt) {
    throw new ApiError(400, 'Cannot mark absent because teacher has a Check-In recorded.');
  }

  const beforeState = record ? { status: record.status } : { status: 'not_checked_in' };

  if (record) {
    record.status = 'absent';
    record.adminNote = note || 'Confirmed absent by Admin';
    record.confirmedBy = admin._id;
    await record.save();
  } else {
    record = await AttendanceRecord.create({
      teacherId: teacher._id,
      attendanceDate,
      status: 'absent',
      adminNote: note || 'Confirmed absent by Admin',
      confirmedBy: admin._id,
    });
  }

  await AttendanceAuditLog.create({
    actorAdminId: admin._id,
    actorName: admin.name,
    actionType: 'ABSENCE_CONFIRMED',
    targetType: 'attendance_record',
    targetId: record._id.toString(),
    teacherId: teacher._id,
    teacherName: teacher.fullName,
    beforeState,
    afterState: { status: 'absent', attendanceDate },
    note: record.adminNote,
    ipAddress,
  });

  return record.toObject();
};

/**
 * Simple admin-only manual attendance correction.
 * Allows fixing missing Arrival, missing Departure, or status with a mandatory explanation
 * and full before/after audit logging.
 */
const correctAttendanceRecord = async (
  { teacherId, attendanceDate, status, arrivalTime, departureTime, reason },
  admin,
  ipAddress = ''
) => {
  const teacher = await AttendanceTeacher.findById(teacherId);
  if (!teacher) {
    throw new ApiError(404, 'Teacher not found.');
  }

  let record = await AttendanceRecord.findOne({
    teacherId: teacher._id,
    attendanceDate,
  });

  const beforeState = record
    ? {
        status: record.status,
        checkInAt: record.checkInAt,
        checkOutAt: record.checkOutAt,
        checkOutStatus: record.checkOutStatus,
        missingDeparture: Boolean(record.missingDeparture),
        adminNote: record.adminNote,
      }
    : {
        status: 'not_checked_in',
        checkInAt: null,
        checkOutAt: null,
        checkOutStatus: 'pending',
        missingDeparture: false,
        adminNote: '',
      };

  let nextCheckInAt = record?.checkInAt ? new Date(record.checkInAt) : null;
  if (arrivalTime === null) {
    nextCheckInAt = null;
  } else if (typeof arrivalTime === 'string' && arrivalTime.length > 0) {
    const parsedArrival = buildKarachiDateTime(attendanceDate, arrivalTime);
    if (!parsedArrival) {
      throw new ApiError(400, 'Invalid Arrival time format.');
    }
    nextCheckInAt = parsedArrival;
  }

  let nextCheckOutAt = record?.checkOutAt ? new Date(record.checkOutAt) : null;
  if (departureTime === null) {
    nextCheckOutAt = null;
  } else if (typeof departureTime === 'string' && departureTime.length > 0) {
    const parsedDeparture = buildKarachiDateTime(attendanceDate, departureTime);
    if (!parsedDeparture) {
      throw new ApiError(400, 'Invalid Departure time format.');
    }
    nextCheckOutAt = parsedDeparture;
  }

  const settings = await getSafeAdminSettings();
  const lateThreshold = settings?.lateThresholdTime || '16:00';
  const expectedDeparture = settings?.expectedDepartureTime || '19:00';

  let nextStatus = status;
  if (nextStatus === 'absent' || nextStatus === 'on_leave') {
    if (arrivalTime === undefined) {
      nextCheckInAt = null;
    }
    if (departureTime === undefined) {
      nextCheckOutAt = null;
    }
  } else if (!nextStatus) {
    if (nextCheckInAt) {
      nextStatus = isLateCheckIn(nextCheckInAt, lateThreshold) ? 'late' : 'present';
    } else {
      nextStatus = record?.status || 'absent';
    }
  }

  if (nextCheckOutAt && !nextCheckInAt) {
    throw new ApiError(
      400,
      'Cannot record a Departure time without an Arrival time.'
    );
  }
  if (nextCheckInAt && nextCheckOutAt && nextCheckOutAt < nextCheckInAt) {
    throw new ApiError(400, 'Departure time cannot be earlier than Arrival time.');
  }

  const nextMissingDeparture = Boolean(
    nextCheckInAt && !nextCheckOutAt && ['present', 'late'].includes(nextStatus)
  );
  let nextEarly = false;
  let nextCheckOutStatus = 'pending';
  let nextWorkedMinutes = 0;

  if (nextCheckInAt && nextCheckOutAt) {
    nextEarly = isEarlyDeparture(nextCheckOutAt, expectedDeparture);
    nextCheckOutStatus = nextEarly ? 'early_departure' : 'checked_out';
    nextWorkedMinutes = Math.max(
      0,
      Math.round((nextCheckOutAt.getTime() - nextCheckInAt.getTime()) / 60000)
    );
  } else if (nextMissingDeparture) {
    nextCheckOutStatus = 'missed';
  }

  const now = new Date();
  if (!record) {
    record = new AttendanceRecord({
      teacherId: teacher._id,
      attendanceDate,
      originalSnapshot: {
        status: beforeState.status,
        checkInAt: null,
        checkOutAt: null,
        checkOutStatus: 'pending',
        isEarlyDeparture: false,
        capturedAt: now,
      },
    });
  } else if (!record.originalSnapshot) {
    record.originalSnapshot = {
      status: beforeState.status,
      checkInAt: beforeState.checkInAt,
      checkOutAt: beforeState.checkOutAt,
      checkOutStatus: beforeState.checkOutStatus,
      isEarlyDeparture: Boolean(record.isEarlyDeparture),
      capturedAt: now,
    };
  }

  record.status = nextStatus;
  record.checkInAt = nextCheckInAt;
  record.checkOutAt = nextCheckOutAt;
  record.missingDeparture = nextMissingDeparture;
  record.isEarlyDeparture = nextEarly;
  record.checkOutStatus = nextCheckOutStatus;
  record.workedMinutes = nextWorkedMinutes;
  record.isCorrected = true;
  record.adminNote = reason;
  record.correctedBy = admin._id;
  record.correctedAt = now;
  record.confirmedBy = admin._id;
  if (nextStatus !== 'on_leave') {
    record.leaveRequestId = null;
  }

  await record.save();

  const afterState = {
    attendanceDate,
    status: record.status,
    checkInAt: record.checkInAt,
    checkOutAt: record.checkOutAt,
    checkOutStatus: record.checkOutStatus,
    missingDeparture: record.missingDeparture,
    adminNote: record.adminNote,
  };

  await AttendanceAuditLog.create({
    actorAdminId: admin._id,
    actorType: 'admin',
    actorName: admin.name,
    actionType: 'ATTENDANCE_CORRECTED',
    targetType: 'attendance_record',
    targetId: record._id.toString(),
    teacherId: teacher._id,
    teacherName: teacher.fullName,
    beforeState,
    afterState,
    note: reason,
    ipAddress,
  });

  return record.toObject();
};

const recordManualGpsException = async (
  { teacherId, attendanceDate, eventType, time, note },
  admin,
  ipAddress = ''
) => {
  const teacher = await AttendanceTeacher.findById(teacherId);
  if (!teacher) {
    throw new ApiError(404, 'Teacher not found.');
  }

  const settings = await getOrInitSettings();
  const eventTimestamp = buildKarachiDateTime(attendanceDate, time);
  if (!eventTimestamp) {
    throw new ApiError(400, 'Invalid time specified.');
  }

  let record = await AttendanceRecord.findOne({
    teacherId: teacher._id,
    attendanceDate,
  });

  const beforeState = record
    ? {
        status: record.status,
        checkInAt: record.checkInAt,
        checkOutAt: record.checkOutAt,
      }
    : null;

  if (!record) {
    record = new AttendanceRecord({
      teacherId: teacher._id,
      attendanceDate,
      status: 'not_checked_in',
    });
  }

  if (eventType === 'check_in') {
    const late = isLateCheckIn(eventTimestamp, settings.lateThresholdTime);
    record.status = late ? 'late' : 'present';
    record.checkInAt = eventTimestamp;
    record.checkInGps = {
      method: 'admin_exception',
      status: 'admin_exception',
      verifiedAt: new Date(),
      note,
    };
  } else {
    if (!record.checkInAt) {
      throw new ApiError(400, 'Record Check-In before recording a Check-Out exception.');
    }
    const early = isEarlyDeparture(eventTimestamp, settings.expectedDepartureTime);
    record.checkOutAt = eventTimestamp;
    record.isEarlyDeparture = early;
    record.checkOutStatus = early ? 'early_departure' : 'checked_out';
    record.workedMinutes = Math.max(
      0,
      Math.round((eventTimestamp.getTime() - new Date(record.checkInAt).getTime()) / 60000)
    );
    record.checkOutGps = {
      method: 'admin_exception',
      status: 'admin_exception',
      verifiedAt: new Date(),
      note,
    };
  }

  record.adminNote = note;
  record.confirmedBy = admin._id;
  await record.save();

  await AttendanceAuditLog.create({
    actorAdminId: admin._id,
    actorName: admin.name,
    actionType: 'GPS_EXCEPTION_APPROVED',
    targetType: 'attendance_record',
    targetId: record._id.toString(),
    teacherId: teacher._id,
    teacherName: teacher.fullName,
    beforeState,
    afterState: {
      eventType,
      time,
      status: record.status,
      checkInAt: record.checkInAt,
      checkOutAt: record.checkOutAt,
    },
    note,
    ipAddress,
  });

  return record.toObject();
};

const listCorrectionRequests = async ({ status } = {}) => {
  const filter = {};
  if (status && status !== 'all') {
    filter.status = status;
  }

  return AttendanceCorrectionRequest.find(filter)
    .populate('teacherId', 'facultyId fullName designation photoUrl')
    .populate('reviewedBy', 'name email')
    .sort({ status: 1, createdAt: -1 })
    .lean();
};

const reviewCorrectionRequest = async (
  requestId,
  { decision, adminNote },
  admin,
  ipAddress = ''
) => {
  const reqDoc = await AttendanceCorrectionRequest.findById(requestId).populate(
    'teacherId',
    'facultyId fullName'
  );
  if (!reqDoc) {
    throw new ApiError(404, 'Correction request not found.');
  }
  if (reqDoc.status !== 'pending') {
    throw new ApiError(400, 'Only pending correction requests can be reviewed.');
  }
  if (decision === 'reject' && (!adminNote || !adminNote.trim())) {
    throw new ApiError(400, 'Please enter an administrative note explaining the rejection.');
  }

  const teacherId = reqDoc.teacherId._id || reqDoc.teacherId;
  const teacherName = reqDoc.teacherId.fullName || '';

  if (decision === 'reject') {
    reqDoc.status = 'rejected';
    reqDoc.adminNote = adminNote.trim();
    reqDoc.reviewedBy = admin._id;
    reqDoc.reviewedAt = new Date();
    await reqDoc.save();

    await AttendanceAuditLog.create({
      actorAdminId: admin._id,
      actorName: admin.name,
      actionType: 'CORRECTION_REJECTED',
      targetType: 'correction_request',
      targetId: reqDoc._id.toString(),
      teacherId,
      teacherName,
      beforeState: {
        status: 'pending',
        attendanceDate: reqDoc.attendanceDate,
        correctionType: reqDoc.correctionType,
        requestedTimeLabel: reqDoc.requestedTimeLabel,
      },
      afterState: {
        status: 'rejected',
        attendanceDate: reqDoc.attendanceDate,
        correctionType: reqDoc.correctionType,
      },
      note: reqDoc.adminNote,
      ipAddress,
    });

    return reqDoc.toObject();
  }

  const existingRecord = await AttendanceRecord.findOne({
    teacherId,
    attendanceDate: reqDoc.attendanceDate,
  }).lean();

  const beforeState = existingRecord
    ? {
        status: existingRecord.status,
        checkInAt: existingRecord.checkInAt,
        checkOutAt: existingRecord.checkOutAt,
      }
    : {
        status: 'not_checked_in',
        checkInAt: null,
        checkOutAt: null,
      };

  const effectiveNote =
    (adminNote && adminNote.trim()) ||
    `Approved ${reqDoc.correctionType === 'missed_check_in' ? 'missed check-in' : 'forgotten check-out'} correction request: ${reqDoc.reason}`;

  const correctionPayload = {
    teacherId: String(teacherId),
    attendanceDate: reqDoc.attendanceDate,
    reason: effectiveNote,
    ...(reqDoc.correctionType === 'missed_check_in'
      ? { arrivalTime: reqDoc.requestedTimeLabel }
      : {
          departureTime: reqDoc.requestedTimeLabel,
          ...(existingRecord && ['present', 'late'].includes(existingRecord.status)
            ? { status: existingRecord.status }
            : {}),
        }),
  };

  const updatedRecord = await correctAttendanceRecord(
    correctionPayload,
    admin,
    ipAddress
  );

  reqDoc.attendanceRecordId = updatedRecord._id || reqDoc.attendanceRecordId;
  reqDoc.status = 'approved';
  reqDoc.adminNote = (adminNote && adminNote.trim()) || 'Approved by Admin';
  reqDoc.reviewedBy = admin._id;
  reqDoc.reviewedAt = new Date();
  await reqDoc.save();

  await AttendanceAuditLog.create({
    actorAdminId: admin._id,
    actorName: admin.name,
    actionType: 'CORRECTION_APPROVED',
    targetType: 'correction_request',
    targetId: reqDoc._id.toString(),
    teacherId,
    teacherName,
    beforeState,
    afterState: {
      status: updatedRecord.status,
      checkInAt: updatedRecord.checkInAt,
      checkOutAt: updatedRecord.checkOutAt,
      requestedTime: reqDoc.requestedTimeLabel,
    },
    note: reqDoc.adminNote,
    ipAddress,
  });

  return reqDoc.toObject();
};

const listLeaveRequests = async ({ status, category } = {}) => {
  const filter = {};
  if (status && status !== 'all') filter.status = status;
  if (category && category !== 'all') filter.category = category;

  return LeaveRequest.find(filter)
    .populate('teacherId', 'facultyId fullName designation photoUrl')
    .populate('reviewedBy', 'name email')
    .sort({ createdAt: -1 })
    .lean();
};

const reviewLeaveRequest = async (
  leaveId,
  { decision, adminNote },
  admin,
  ipAddress = ''
) => {
  const leave = await LeaveRequest.findById(leaveId).populate(
    'teacherId',
    'facultyId fullName'
  );
  if (!leave) {
    throw new ApiError(404, 'Leave request not found.');
  }
  if (leave.status !== 'pending') {
    throw new ApiError(400, 'Only pending leave requests can be reviewed.');
  }

  const teacherId = leave.teacherId._id || leave.teacherId;
  const teacherName = leave.teacherId.fullName || '';

  if (decision === 'reject') {
    leave.status = 'rejected';
    leave.adminNote = adminNote || 'Rejected by Admin';
    leave.reviewedBy = admin._id;
    leave.reviewedAt = new Date();
    await leave.save();

    await AttendanceAuditLog.create({
      actorAdminId: admin._id,
      actorName: admin.name,
      actionType: 'LEAVE_REJECTED',
      targetType: 'leave_request',
      targetId: leave._id.toString(),
      teacherId,
      teacherName,
      afterState: { status: 'rejected', startDate: leave.startDate, endDate: leave.endDate },
      note: leave.adminNote,
      ipAddress,
    });

    return leave.toObject();
  }

  leave.status = 'approved';
  const overlappingApproved = await LeaveRequest.exists({
    _id: { $ne: leave._id },
    teacherId,
    status: 'approved',
    startDate: { $lte: leave.endDate },
    endDate: { $gte: leave.startDate },
  });
  if (overlappingApproved) {
    throw new ApiError(
      409,
      'This teacher already has another overlapping approved leave request for those dates.'
    );
  }
  leave.adminNote = adminNote || 'Approved by Admin';
  leave.reviewedBy = admin._id;
  leave.reviewedAt = new Date();
  await leave.save();

  const dates = expandDateRange(leave.startDate, leave.endDate);
  for (const dateStr of dates) {
    const existing = await AttendanceRecord.findOne({ teacherId, attendanceDate: dateStr });
    if (existing && existing.checkInAt) {
      continue; // Never overwrite an actual physical Arrival
    }
    if (existing) {
      existing.status = 'on_leave';
      existing.leaveRequestId = leave._id;
      existing.missingDeparture = false;
      existing.adminNote = `Approved ${leave.category} leave`;
      existing.confirmedBy = admin._id;
      await existing.save();
    } else {
      await AttendanceRecord.create({
        teacherId,
        attendanceDate: dateStr,
        status: 'on_leave',
        leaveRequestId: leave._id,
        missingDeparture: false,
        adminNote: `Approved ${leave.category} leave`,
        confirmedBy: admin._id,
      });
    }
  }

  await AttendanceAuditLog.create({
    actorAdminId: admin._id,
    actorName: admin.name,
    actionType: 'LEAVE_APPROVED',
    targetType: 'leave_request',
    targetId: leave._id.toString(),
    teacherId,
    teacherName,
    afterState: {
      status: 'approved',
      category: leave.category,
      startDate: leave.startDate,
      endDate: leave.endDate,
    },
    note: leave.adminNote,
    ipAddress,
  });

  return leave.toObject();
};

const reviewLeaveCancellation = async (
  leaveId,
  { decision, adminNote },
  admin,
  ipAddress = ''
) => {
  const leave = await LeaveRequest.findById(leaveId).populate(
    'teacherId',
    'facultyId fullName'
  );
  if (!leave) {
    throw new ApiError(404, 'Leave request not found.');
  }
  if (leave.status !== 'cancellation_requested') {
    throw new ApiError(400, 'This leave request does not have a pending cancellation request.');
  }

  const teacherId = leave.teacherId._id || leave.teacherId;
  const teacherName = leave.teacherId.fullName || '';

  if (decision === 'approve') {
    leave.status = 'cancelled';
    leave.adminNote = adminNote || 'Leave cancellation approved by Admin';
    leave.cancellationReviewedBy = admin._id;
    leave.cancellationReviewedAt = new Date();
    await leave.save();

    await AttendanceRecord.deleteMany({
      teacherId,
      leaveRequestId: leave._id,
      status: 'on_leave',
      checkInAt: null,
    });

    await AttendanceAuditLog.create({
      actorAdminId: admin._id,
      actorName: admin.name,
      actionType: 'LEAVE_CANCELLATION_APPROVED',
      targetType: 'leave_request',
      targetId: leave._id.toString(),
      teacherId,
      teacherName,
      afterState: { status: 'cancelled' },
      note: leave.adminNote,
      ipAddress,
    });
  } else {
    leave.status = 'approved';
    leave.adminNote = adminNote || 'Leave cancellation rejected; leave remains active';
    leave.cancellationReviewedBy = admin._id;
    leave.cancellationReviewedAt = new Date();
    await leave.save();

    await AttendanceAuditLog.create({
      actorAdminId: admin._id,
      actorName: admin.name,
      actionType: 'LEAVE_CANCELLATION_REJECTED',
      targetType: 'leave_request',
      targetId: leave._id.toString(),
      teacherId,
      teacherName,
      afterState: { status: 'approved' },
      note: leave.adminNote,
      ipAddress,
    });
  }

  return leave.toObject();
};

const ALLOWED_REPORT_TYPES = new Set([
  'daily',
  'monthly',
  'corrections',
  'leaves',
  'late',
  'absent',
  'missed_checkout',
]);

const normalizeReportType = (rawType) => {
  const value = rawType === undefined || rawType === null || String(rawType).trim() === ''
    ? 'daily'
    : String(rawType).trim();
  if (!ALLOWED_REPORT_TYPES.has(value)) {
    throw new ApiError(
      400,
      'Invalid report type. Allowed types: daily, monthly, corrections, leaves, late, absent, missed_checkout.'
    );
  }
  return value;
};

const getReportsData = async ({ type = 'daily', date, month, from, to, teacherId } = {}) => {
  const reportType = normalizeReportType(type);
  if (reportType === 'monthly') {
    return { type: 'monthly', ...(await getMonthlySummary(month)) };
  }

  if (reportType === 'corrections') {
    const items = await listCorrectionRequests({});
    return { type: 'corrections', items };
  }

  if (reportType === 'leaves') {
    const items = await listLeaveRequests({});
    return { type: 'leaves', items };
  }

  if (reportType === 'daily') {
    return { type: 'daily', ...(await getDailyAttendanceRows({ date })) };
  }

  // Range / filtered records (late, absent, missed_checkout)
  const query = {};
  if (from || to) {
    query.attendanceDate = {};
    if (from) query.attendanceDate.$gte = from;
    if (to) query.attendanceDate.$lte = to;
  }
  if (teacherId) query.teacherId = teacherId;
  if (reportType === 'late') query.status = 'late';
  if (reportType === 'absent') query.status = 'absent';
  if (reportType === 'missed_checkout') {
    query.checkInAt = { $ne: null };
    query.checkOutAt = null;
  }

  const records = await AttendanceRecord.find(query)
    .populate('teacherId', 'facultyId fullName designation')
    .sort({ attendanceDate: -1 })
    .limit(500)
    .lean();

  return { type: reportType, records };
};

const escapeCsvCell = (val) => {
  let s = val === null || val === undefined ? '' : String(val);
  // Mitigate spreadsheet CSV formula injection (=, +, -, @, tab, CR)
  if (/^[=+\-@\t\r]/.test(s)) {
    s = `'${s}`;
  }
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
};

const exportReportCsv = async (params) => {
  const data = await getReportsData(params);
  let headers = [];
  let rows = [];

  if (data.type === 'daily') {
    headers = ['Date', 'Faculty ID', 'Teacher Name', 'Designation', 'Arrival', 'Departure', 'Status', 'Missing Departure', 'Admin Note'];
    rows = data.rows.map((r) => [
      r.attendanceDate,
      r.facultyId,
      r.fullName,
      r.designation,
      r.checkInLabel || '-',
      r.checkOutLabel || '-',
      r.status,
      r.missingDeparture ? 'Yes' : 'No',
      r.adminNote || '',
    ]);
  } else if (data.type === 'monthly') {
    headers = ['Month', 'Faculty ID', 'Teacher Name', 'Present', 'Late', 'Absent', 'On Leave', 'Missing Departure', 'On-Time %'];
    rows = data.summary.map((r) => [
      data.month,
      r.facultyId,
      r.fullName,
      r.presentDays,
      r.lateDays,
      r.absentDays,
      r.leaveDays,
      r.missedCheckOuts,
      `${r.onTimeRate}%`,
    ]);
  } else if (data.type === 'corrections') {
    headers = ['Date', 'Faculty ID', 'Teacher', 'Type', 'Requested Time', 'Status', 'Reason', 'Admin Note'];
    rows = data.items.map((c) => [
      c.attendanceDate,
      c.teacherId?.facultyId || '',
      c.teacherId?.fullName || '',
      c.correctionType,
      c.requestedTimeLabel,
      c.status,
      c.reason,
      c.adminNote || '',
    ]);
  } else if (data.type === 'leaves') {
    headers = ['Faculty ID', 'Teacher', 'Category', 'Start Date', 'End Date', 'Days', 'Status', 'Reason', 'Admin Note'];
    rows = data.items.map((l) => [
      l.teacherId?.facultyId || '',
      l.teacherId?.fullName || '',
      l.category,
      l.startDate,
      l.endDate,
      l.totalDays,
      l.status,
      l.reason,
      l.adminNote || '',
    ]);
  } else {
    headers = ['Date', 'Faculty ID', 'Teacher', 'Arrival', 'Departure', 'Status', 'Missing Departure', 'Note'];
    rows = (data.records || []).map((r) => [
      r.attendanceDate,
      r.teacherId?.facultyId || '',
      r.teacherId?.fullName || '',
      formatTimePKT(r.checkInAt) || '-',
      formatTimePKT(r.checkOutAt) || '-',
      r.status,
      r.missingDeparture || (r.checkInAt && !r.checkOutAt) ? 'Yes' : 'No',
      r.adminNote || '',
    ]);
  }

  const csvLines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ];
  return csvLines.join('\r\n');
};

const listAuditLogs = async ({ actionType, teacherId, limit = 100 } = {}) => {
  const filter = {};
  if (actionType && actionType !== 'all') filter.actionType = actionType;
  if (teacherId && teacherId !== 'all') filter.teacherId = teacherId;

  return AttendanceAuditLog.find(filter)
    .sort({ createdAt: -1 })
    .limit(Math.min(250, Number(limit) || 100))
    .lean();
};

module.exports = {
  getDashboardOverview,
  getDailyAttendanceRows,
  getMonthlySummary,
  getTeacherHistory,
  confirmTeacherAbsent,
  correctAttendanceRecord,
  recordManualGpsException,
  listCorrectionRequests,
  reviewCorrectionRequest,
  listLeaveRequests,
  reviewLeaveRequest,
  reviewLeaveCancellation,
  getReportsData,
  normalizeReportType,
  exportReportCsv,
  listAuditLogs,
};
