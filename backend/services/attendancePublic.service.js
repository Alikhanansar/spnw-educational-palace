const mongoose = require('mongoose');
const AttendanceTeacher = require('../models/AttendanceTeacher.model');
const AttendanceRecord = require('../models/AttendanceRecord.model');
const AttendanceCorrectionRequest = require('../models/AttendanceCorrectionRequest.model');
const LeaveRequest = require('../models/LeaveRequest.model');
const AttendanceAuditLog = require('../models/AttendanceAuditLog.model');
const AttendanceSettings = require('../models/AttendanceSettings.model');
const { getOrInitSettings } = require('./attendanceSettings.service');
const ApiError = require('../utils/ApiError');
const { verifyCampusLocation } = require('../utils/geo');
const {
  TIMEZONE,
  getKarachiDateString,
  getKarachiTimeParts,
  isLateCheckIn,
  isEarlyDeparture,
  buildKarachiDateTime,
  expandDateRange,
  formatTimePKT,
} = require('../utils/attendanceTime');
const { verifyPinHash, signTeacherKioskToken } = require('../utils/pinSecurity');

const MAX_PIN_FAILURES = 5;
const PIN_LOCKOUT_MS = 15 * 60 * 1000;

const EXPECTED_ARRIVAL_TIME = '15:00'; // 3:00 PM PKT
const LATE_THRESHOLD_TIME = '16:00'; // 4:00 PM PKT (4:01 PM+ is Late)
const EXPECTED_DEPARTURE_TIME = '19:00'; // 7:00 PM PKT

const getSafeSettings = async () => {
  const isMocked = Boolean(AttendanceSettings.findOne?.mock);
  if (mongoose.connection.readyState === 1 || isMocked) {
    try {
      return await getOrInitSettings();
    } catch {
      // Fall back to safe defaults in isolated test environments
    }
  }
  return {
    campusName: 'SPNW Educational Palace',
    campusLatitude: null,
    campusLongitude: null,
    allowedRadiusMeters: 150,
    maxGpsAccuracyMeters: 75,
    expectedArrivalTime: EXPECTED_ARRIVAL_TIME,
    lateThresholdTime: LATE_THRESHOLD_TIME,
    expectedDepartureTime: EXPECTED_DEPARTURE_TIME,
    timezone: TIMEZONE,
  };
};

const extractOptionalGpsCoords = (payload = {}) => {
  const source = payload && typeof payload === 'object' && payload.gps && typeof payload.gps === 'object'
    ? payload.gps
    : payload;
  if (!source || typeof source !== 'object') return null;
  const lat = Number(source.lat);
  const lng = Number(source.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return null;
  }
  const accuracy = Number(source.accuracy);
  return {
    lat,
    lng,
    accuracy: Number.isFinite(accuracy) ? accuracy : null,
  };
};

const resolveOptionalGpsEvent = (payload, settings, now = new Date()) => {
  const coords = extractOptionalGpsCoords(payload);
  if (!coords) {
    return {
      lat: null,
      lng: null,
      accuracy: null,
      distanceMeters: null,
      method: 'unavailable',
      status: 'unavailable',
      verifiedAt: null,
      note: 'GPS unavailable or location permission denied',
    };
  }

  const hasCampusConfig =
    settings?.campusLatitude !== null &&
    settings?.campusLatitude !== undefined &&
    settings?.campusLongitude !== null &&
    settings?.campusLongitude !== undefined;

  if (!hasCampusConfig) {
    return {
      lat: coords.lat,
      lng: coords.lng,
      accuracy: coords.accuracy !== null ? Math.round(coords.accuracy) : null,
      distanceMeters: null,
      method: 'unverified_gps',
      status: 'unverified',
      verifiedAt: null,
      note: 'Campus coordinates not configured; location recorded unverified',
    };
  }

  const verification = verifyCampusLocation({
    lat: coords.lat,
    lng: coords.lng,
    accuracy: coords.accuracy,
    settings,
  });

  if (!verification.ok) {
    throw new ApiError(400, verification.message);
  }

  return {
    lat: coords.lat,
    lng: coords.lng,
    accuracy: verification.accuracyMeters,
    distanceMeters: verification.distanceMeters,
    method: 'gps',
    status: 'verified',
    verifiedAt: now,
    note: verification.message,
  };
};

const safeCreateTeacherAuditLog = async (payload) => {
  if (mongoose.connection.readyState === 1 || Boolean(AttendanceAuditLog.create?.mock)) {
    await AttendanceAuditLog.create(payload);
  }
};

const listActiveTeachers = async () => {
  const teachers = await AttendanceTeacher.find({
    isActive: true,
    isArchived: false,
  })
    .sort({ fullName: 1 })
    .exec();

  return teachers.map((t) => t.toPublicSummary());
};

const getApprovedLeaveForDate = async (teacherId, dateStr) =>
  LeaveRequest.findOne({
    teacherId,
    status: { $in: ['approved', 'cancellation_requested'] },
    startDate: { $lte: dateStr },
    endDate: { $gte: dateStr },
  }).lean();

const buildTeacherStatusPayload = async (teacher, now = new Date()) => {
  const timeParts = getKarachiTimeParts(now);
  const todayDate = timeParts.dateStr;
  const canQueryCorrections =
    mongoose.connection.readyState === 1 ||
    Boolean(AttendanceCorrectionRequest.find?.mock);

  const [todayRecord, approvedLeave, recentRecords, leaveRequests, correctionRequests, settings] =
    await Promise.all([
      AttendanceRecord.findOne({ teacherId: teacher._id, attendanceDate: todayDate }).lean(),
      getApprovedLeaveForDate(teacher._id, todayDate),
      AttendanceRecord.find({ teacherId: teacher._id })
        .sort({ attendanceDate: -1 })
        .limit(14)
        .lean(),
      LeaveRequest.find({ teacherId: teacher._id })
        .sort({ createdAt: -1 })
        .limit(25)
        .lean(),
      canQueryCorrections
        ? AttendanceCorrectionRequest.find({ teacherId: teacher._id })
            .sort({ createdAt: -1 })
            .limit(25)
            .lean()
        : Promise.resolve([]),
      getSafeSettings(),
    ]);

  const effectiveStatus = approvedLeave && !todayRecord?.checkInAt
    ? 'on_leave'
    : todayRecord?.status || 'not_checked_in';
  const hasArrival = Boolean(todayRecord?.checkInAt);
  const hasDeparture = Boolean(todayRecord?.checkOutAt);
  const isConfirmedAbsent = todayRecord?.status === 'absent';
  const isOnApprovedLeave = effectiveStatus === 'on_leave';
  const missingDeparture = Boolean(
    todayRecord?.missingDeparture ||
      (hasArrival && !hasDeparture && todayRecord?.checkOutStatus === 'missed')
  );

  const canMarkArrival = !isOnApprovedLeave && !hasArrival && !isConfirmedAbsent;
  const canMarkDeparture = !isOnApprovedLeave && hasArrival && !hasDeparture;
  const gpsConfigured =
    settings?.campusLatitude !== null &&
    settings?.campusLatitude !== undefined &&
    settings?.campusLongitude !== null &&
    settings?.campusLongitude !== undefined;

  return {
    teacher: teacher.toPublicSummary(),
    serverDatePKT: todayDate,
    serverTimePKT: timeParts.timeLabel,
    serverHourPKT: timeParts.hour,
    serverMinutePKT: timeParts.minute,
    settings: {
      campusName: settings?.campusName || 'SPNW Educational Palace',
      gpsConfigured,
      allowedRadiusMeters: gpsConfigured ? Number(settings.allowedRadiusMeters) || 150 : 0,
      maxGpsAccuracyMeters: gpsConfigured ? Number(settings.maxGpsAccuracyMeters) || 75 : 0,
      expectedArrivalTime: settings?.expectedArrivalTime || EXPECTED_ARRIVAL_TIME,
      lateThresholdTime: settings?.lateThresholdTime || LATE_THRESHOLD_TIME,
      expectedDepartureTime: settings?.expectedDepartureTime || EXPECTED_DEPARTURE_TIME,
      timezone: settings?.timezone || TIMEZONE,
    },
    today: {
      attendanceDate: todayDate,
      status: effectiveStatus,
      checkInAt: todayRecord?.checkInAt || null,
      checkInLabel: formatTimePKT(todayRecord?.checkInAt),
      checkOutAt: todayRecord?.checkOutAt || null,
      checkOutLabel: formatTimePKT(todayRecord?.checkOutAt),
      checkOutStatus: todayRecord?.checkOutStatus || 'pending',
      isEarlyDeparture: Boolean(todayRecord?.isEarlyDeparture),
      missingDeparture,
      workedMinutes: todayRecord?.workedMinutes || 0,
      isCorrected: Boolean(todayRecord?.isCorrected),
      leaveCategory: approvedLeave?.category || null,
      canCheckIn: canMarkArrival,
      canCheckOut: canMarkDeparture,
      canMarkArrival,
      canMarkDeparture,
      isCompleted: hasArrival && hasDeparture,
    },
    recentRecords,
    correctionRequests,
    leaveRequests,
  };
};

const verifyTeacherPin = async ({ teacherId, pin }, now = new Date()) => {
  const teacher = await AttendanceTeacher.findById(teacherId)
    .select('+pinHash +failedPinAttempts +pinLockedUntil')
    .exec();

  if (!teacher) {
    throw new ApiError(404, 'Selected teacher profile was not found.');
  }

  if (!teacher.isActive || teacher.isArchived) {
    throw new ApiError(
      403,
      'This teacher attendance profile is deactivated. Please contact the Administrator.'
    );
  }

  if (teacher.pinLockedUntil && teacher.pinLockedUntil > now) {
    const minutesLeft = Math.ceil((teacher.pinLockedUntil - now) / 60000);
    throw new ApiError(
      429,
      `Too many incorrect PIN attempts. Please wait ${minutesLeft} minute(s) or ask an Admin to reset your PIN.`
    );
  }

  const matches = await verifyPinHash(pin, teacher.pinHash);
  if (!matches) {
    const nextFailures = (teacher.failedPinAttempts || 0) + 1;
    teacher.failedPinAttempts = nextFailures;
    if (nextFailures >= MAX_PIN_FAILURES) {
      teacher.pinLockedUntil = new Date(now.getTime() + PIN_LOCKOUT_MS);
    }
    await teacher.save();

    const remaining = Math.max(0, MAX_PIN_FAILURES - nextFailures);
    throw new ApiError(
      401,
      remaining > 0
        ? `Incorrect 4-digit PIN. ${remaining} attempt(s) remaining.`
        : 'PIN locked for 15 minutes due to repeated incorrect attempts.'
    );
  }

  if (teacher.failedPinAttempts > 0 || teacher.pinLockedUntil) {
    teacher.failedPinAttempts = 0;
    teacher.pinLockedUntil = null;
    await teacher.save();
  }

  const teacherActionToken = signTeacherKioskToken(teacher);
  const statusPayload = await buildTeacherStatusPayload(teacher, now);

  return {
    teacherActionToken,
    ...statusPayload,
  };
};

/**
 * Records server-timestamped Arrival in Asia/Karachi timezone.
 * Rules: <= 4:00 PM PKT is Present, 4:01 PM onwards is Late.
 */
const markCheckIn = async (teacher, payload = {}, now = new Date()) => {
  if (!teacher.isActive || teacher.isArchived) {
    throw new ApiError(
      403,
      'Your teacher attendance profile is currently inactive. Please contact the Administrator.'
    );
  }

  const todayDate = getKarachiDateString(now);

  const [approvedLeave, settings] = await Promise.all([
    getApprovedLeaveForDate(teacher._id, todayDate),
    getSafeSettings(),
  ]);

  if (approvedLeave) {
    throw new ApiError(
      400,
      'You have an approved leave for today. Contact the Administrator if your schedule changed.'
    );
  }

  const existing = await AttendanceRecord.findOne({
    teacherId: teacher._id,
    attendanceDate: todayDate,
  });

  if (existing && existing.checkInAt) {
    throw new ApiError(
      409,
      `Arrival has already been recorded today at ${formatTimePKT(existing.checkInAt)}.`
    );
  }

  if (existing && existing.status === 'absent') {
    throw new ApiError(
      400,
      'Today is marked as Absent by Admin. Please contact the Administrator.'
    );
  }

  const checkInGps = resolveOptionalGpsEvent(payload, settings, now);
  const lateCutoff = settings?.lateThresholdTime || LATE_THRESHOLD_TIME;
  const late = isLateCheckIn(now, lateCutoff);
  const status = late ? 'late' : 'present';

  if (existing) {
    existing.status = status;
    existing.checkInAt = now;
    existing.checkInGps = checkInGps;
    existing.missingDeparture = false;
    existing.checkOutStatus = 'pending';
    await existing.save();
  } else {
    await AttendanceRecord.create({
      teacherId: teacher._id,
      attendanceDate: todayDate,
      status,
      checkInAt: now,
      checkInGps,
      checkOutStatus: 'pending',
      missingDeparture: false,
    });
  }

  return buildTeacherStatusPayload(teacher, now);
};

/**
 * Records server-timestamped Departure after Arrival.
 * Never marks a teacher Absent or overwrites Present/Late status.
 */
const markCheckOut = async (teacher, payload = {}, now = new Date()) => {
  if (!teacher.isActive || teacher.isArchived) {
    throw new ApiError(
      403,
      'Your teacher attendance profile is currently inactive. Please contact the Administrator.'
    );
  }

  const todayDate = getKarachiDateString(now);

  const [record, settings] = await Promise.all([
    AttendanceRecord.findOne({
      teacherId: teacher._id,
      attendanceDate: todayDate,
    }),
    getSafeSettings(),
  ]);

  if (!record || !record.checkInAt) {
    throw new ApiError(
      400,
      'Cannot record Departure before recording Arrival for today.'
    );
  }

  if (record.checkOutAt) {
    throw new ApiError(
      409,
      `Departure has already been recorded today at ${formatTimePKT(record.checkOutAt)}.`
    );
  }

  const checkOutGps = resolveOptionalGpsEvent(payload, settings, now);
  const expectedDeparture = settings?.expectedDepartureTime || EXPECTED_DEPARTURE_TIME;
  const early = isEarlyDeparture(now, expectedDeparture);
  record.checkOutAt = now;
  record.checkOutGps = checkOutGps;
  record.missingDeparture = false;
  record.isEarlyDeparture = early;
  record.checkOutStatus = early ? 'early_departure' : 'checked_out';
  record.workedMinutes = Math.max(
    0,
    Math.round((now.getTime() - new Date(record.checkInAt).getTime()) / 60000)
  );

  await record.save();
  return buildTeacherStatusPayload(teacher, now);
};

const submitCorrectionRequest = async (teacher, payload, now = new Date()) => {
  if (!teacher.isActive || teacher.isArchived) {
    throw new ApiError(
      403,
      'Your teacher attendance profile is currently inactive. Please contact the Administrator.'
    );
  }

  const correctionType = payload.correctionType || 'missed_check_out';
  if (correctionType !== 'missed_check_out') {
    throw new ApiError(
      400,
      'Teachers may only submit correction requests for a forgotten check-out.'
    );
  }

  let record = null;
  if (payload.attendanceRecordId) {
    record = await AttendanceRecord.findOne({
      _id: payload.attendanceRecordId,
      teacherId: teacher._id,
    });
  } else if (payload.attendanceDate) {
    record = await AttendanceRecord.findOne({
      teacherId: teacher._id,
      attendanceDate: payload.attendanceDate,
    });
  }

  if (!record) {
    throw new ApiError(
      404,
      'Matching attendance record was not found for your profile.'
    );
  }

  if (!record.checkInAt) {
    throw new ApiError(
      400,
      'Forgotten check-out correction requires an existing Arrival record for that date.'
    );
  }

  if (record.checkOutAt) {
    throw new ApiError(
      409,
      'Departure has already been recorded for this attendance record.'
    );
  }

  const requestedDateTime = buildKarachiDateTime(
    record.attendanceDate,
    payload.requestedTime
  );
  if (!requestedDateTime) {
    throw new ApiError(400, 'Invalid proposed departure time.');
  }

  if (requestedDateTime < new Date(record.checkInAt)) {
    throw new ApiError(
      400,
      'Proposed departure time cannot be earlier than your recorded Arrival time.'
    );
  }

  const existingPending = await AttendanceCorrectionRequest.exists({
    teacherId: teacher._id,
    attendanceDate: record.attendanceDate,
    correctionType,
    status: 'pending',
  });

  if (existingPending) {
    throw new ApiError(
      409,
      'You already have a pending correction request for this attendance record.'
    );
  }

  const created = await AttendanceCorrectionRequest.create({
    teacherId: teacher._id,
    attendanceRecordId: record._id,
    attendanceDate: record.attendanceDate,
    correctionType,
    requestedTime: requestedDateTime,
    requestedTimeLabel: payload.requestedTime,
    reason: payload.reason,
    status: 'pending',
    originalSnapshot: {
      status: record.status,
      checkInAt: record.checkInAt,
      checkOutAt: record.checkOutAt,
    },
  });

  await safeCreateTeacherAuditLog({
    actorAdminId: null,
    actorType: 'teacher',
    actorName: teacher.fullName,
    actionType: 'CORRECTION_REQUESTED',
    targetType: 'correction_request',
    targetId: String(created._id),
    teacherId: teacher._id,
    teacherName: teacher.fullName,
    beforeState: {
      attendanceDate: record.attendanceDate,
      status: record.status,
      checkInAt: record.checkInAt,
      checkOutAt: null,
    },
    afterState: {
      attendanceDate: record.attendanceDate,
      correctionType,
      requestedTimeLabel: payload.requestedTime,
      status: 'pending',
    },
    note: payload.reason,
  });

  return buildTeacherStatusPayload(teacher, now);
};

const cancelCorrectionRequest = async (teacher, requestId, now = new Date()) => {
  const reqDoc = await AttendanceCorrectionRequest.findOne({
    _id: requestId,
    teacherId: teacher._id,
  });

  if (!reqDoc) {
    throw new ApiError(404, 'Correction request not found.');
  }

  if (reqDoc.status !== 'pending') {
    throw new ApiError(
      400,
      'Only pending correction requests can be cancelled.'
    );
  }

  reqDoc.status = 'cancelled';
  await reqDoc.save();

  await safeCreateTeacherAuditLog({
    actorAdminId: null,
    actorType: 'teacher',
    actorName: teacher.fullName,
    actionType: 'CORRECTION_CANCELLED',
    targetType: 'correction_request',
    targetId: String(reqDoc._id),
    teacherId: teacher._id,
    teacherName: teacher.fullName,
    beforeState: {
      attendanceDate: reqDoc.attendanceDate,
      requestedTimeLabel: reqDoc.requestedTimeLabel,
      status: 'pending',
    },
    afterState: {
      attendanceDate: reqDoc.attendanceDate,
      requestedTimeLabel: reqDoc.requestedTimeLabel,
      status: 'cancelled',
    },
    note: 'Cancelled by teacher before Admin review',
  });

  return buildTeacherStatusPayload(teacher, now);
};

const submitLeaveRequest = async (teacher, payload, now = new Date()) => {
  if (payload.endDate < payload.startDate) {
    throw new ApiError(400, 'Leave end date cannot be earlier than start date.');
  }

  const dates = expandDateRange(payload.startDate, payload.endDate, 30);
  if (dates.length === 0) {
    throw new ApiError(400, 'Invalid leave date range.');
  }
  if (dates.length > 30) {
    throw new ApiError(400, 'Single leave request cannot exceed 30 days.');
  }

  const overlapping = await LeaveRequest.exists({
    teacherId: teacher._id,
    status: { $in: ['pending', 'approved', 'cancellation_requested'] },
    startDate: { $lte: payload.endDate },
    endDate: { $gte: payload.startDate },
  });

  if (overlapping) {
    throw new ApiError(
      409,
      'You already have a pending or approved leave request overlapping these dates.'
    );
  }

  await LeaveRequest.create({
    teacherId: teacher._id,
    category: payload.category || 'casual',
    startDate: payload.startDate,
    endDate: payload.endDate,
    totalDays: dates.length,
    reason: payload.reason,
    status: 'pending',
  });

  return buildTeacherStatusPayload(teacher, now);
};

const cancelLeaveRequest = async (
  teacher,
  requestId,
  cancellationReason = '',
  now = new Date()
) => {
  const leave = await LeaveRequest.findOne({
    _id: requestId,
    teacherId: teacher._id,
  });

  if (!leave) {
    throw new ApiError(404, 'Leave request not found.');
  }

  if (leave.status !== 'pending') {
    throw new ApiError(
      400,
      'Only pending leave requests can be cancelled. Please contact the Administrator regarding approved or past leaves.'
    );
  }

  leave.status = 'cancelled';
  leave.cancellationReason = cancellationReason || 'Cancelled by teacher before approval';
  await leave.save();

  return buildTeacherStatusPayload(teacher, now);
};

module.exports = {
  EXPECTED_ARRIVAL_TIME,
  LATE_THRESHOLD_TIME,
  EXPECTED_DEPARTURE_TIME,
  listActiveTeachers,
  verifyTeacherPin,
  buildTeacherStatusPayload,
  markCheckIn,
  markCheckOut,
  submitCorrectionRequest,
  cancelCorrectionRequest,
  submitLeaveRequest,
  cancelLeaveRequest,
};
