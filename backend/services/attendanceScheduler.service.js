const mongoose = require('mongoose');
const AttendanceTeacherModel = require('../models/AttendanceTeacher.model');
const AttendanceRecordModel = require('../models/AttendanceRecord.model');
const LeaveRequestModel = require('../models/LeaveRequest.model');
const AttendanceAuditLogModel = require('../models/AttendanceAuditLog.model');
const AttendanceJobRunModel = require('../models/AttendanceJobRun.model');
const { isDatabaseConnected } = require('../config/db');
const {
  getKarachiDateString,
  addDaysDateString,
  isLateCheckIn,
  getMsUntilNextKarachiMidnight,
} = require('../utils/attendanceTime');

let midnightTimer = null;
let periodicCheckTimer = null;
let activeRunPromise = null;
let listenersAttached = false;

const getDefaultModels = () => ({
  AttendanceTeacher: AttendanceTeacherModel,
  AttendanceRecord: AttendanceRecordModel,
  LeaveRequest: LeaveRequestModel,
  AttendanceAuditLog: AttendanceAuditLogModel,
  AttendanceJobRun: AttendanceJobRunModel,
});

const safeCreateAuditLog = async (AttendanceAuditLog, payload) => {
  await AttendanceAuditLog.create({
    actorAdminId: null,
    actorType: 'system',
    actorName: 'Automated Midnight Scheduler',
    ipAddress: 'system',
    ...payload,
  });
};

/**
 * Processes a single completed Asia/Karachi calendar date (`dateStr` < todayPKT).
 * Idempotent: running multiple times for the same date will not duplicate records
 * or overwrite manually corrected attendance records.
 */
const processCompletedAttendanceDate = async (
  dateStr,
  {
    now = new Date(),
    source = 'scheduler',
    lateThresholdTime = '16:00',
    models = getDefaultModels(),
  } = {}
) => {
  const todayPKT = getKarachiDateString(now);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || ''))) {
    throw new Error(`Invalid attendance date format: ${dateStr}`);
  }
  if (dateStr >= todayPKT) {
    return {
      attendanceDate: dateStr,
      skipped: true,
      reason: 'DATE_NOT_ENDED',
      absentCount: 0,
      leaveCount: 0,
      preservedCount: 0,
      missingDepartureCount: 0,
      skippedCorrectedCount: 0,
    };
  }

  const {
    AttendanceTeacher,
    AttendanceRecord,
    LeaveRequest,
    AttendanceAuditLog,
    AttendanceJobRun,
  } = models;

  const [activeTeachers, existingRecords, approvedLeaves] = await Promise.all([
    AttendanceTeacher.find({
      isActive: true,
      isArchived: { $ne: true },
    }).lean(),
    AttendanceRecord.find({ attendanceDate: dateStr }).lean(),
    LeaveRequest.find({
      status: 'approved',
      startDate: { $lte: dateStr },
      endDate: { $gte: dateStr },
    })
      .sort({ reviewedAt: -1, createdAt: -1 })
      .lean(),
  ]);

  const recordMap = new Map(existingRecords.map((r) => [String(r.teacherId), r]));
  const leaveMap = new Map();
  for (const lv of approvedLeaves) {
    const tid = String(lv.teacherId);
    if (!leaveMap.has(tid)) {
      leaveMap.set(tid, lv);
    }
  }

  const teacherMap = new Map(activeTeachers.map((t) => [String(t._id), t]));
  // Include teachers who already have a record for this date even if later deactivated
  const missingTeacherIds = existingRecords
    .map((r) => String(r.teacherId))
    .filter((tid) => !teacherMap.has(tid));

  if (missingTeacherIds.length > 0) {
    const extraTeachers = await AttendanceTeacher.find({
      _id: { $in: missingTeacherIds },
    }).lean();
    for (const t of extraTeachers) {
      teacherMap.set(String(t._id), { ...t, _inactiveForDate: true });
    }
  }

  let absentCount = 0;
  let leaveCount = 0;
  let preservedCount = 0;
  let missingDepartureCount = 0;
  let skippedCorrectedCount = 0;

  for (const [tid, teacher] of teacherMap.entries()) {
    const existing = recordMap.get(tid) || null;
    const approvedLeave = leaveMap.get(tid) || null;

    // Do not fabricate absences for dates before the teacher profile existed
    if (!existing && !approvedLeave && teacher.createdAt) {
      const createdDatePKT = getKarachiDateString(new Date(teacher.createdAt));
      if (createdDatePKT > dateStr) {
        continue;
      }
    }

    // Never auto-overwrite manually corrected admin attendance records
    if (existing && existing.isCorrected) {
      skippedCorrectedCount += 1;
      if (existing.checkInAt && !existing.checkOutAt && ['present', 'late'].includes(existing.status)) {
        missingDepartureCount += 1;
      }
      continue;
    }

    // 1. Arrival exists: preserve Present / Late status and flag Missing Departure if un-departed
    if (existing && existing.checkInAt) {
      const resolvedStatus = ['present', 'late'].includes(existing.status)
        ? existing.status
        : isLateCheckIn(new Date(existing.checkInAt), lateThresholdTime)
          ? 'late'
          : 'present';

      const isMissingDep = !existing.checkOutAt;
      if (isMissingDep) {
        missingDepartureCount += 1;
      }

      const needsUpdate =
        existing.status !== resolvedStatus ||
        (isMissingDep && (!existing.missingDeparture || existing.checkOutStatus !== 'missed')) ||
        (!isMissingDep && existing.missingDeparture);

      if (needsUpdate) {
        await AttendanceRecord.findOneAndUpdate(
          { teacherId: teacher._id, attendanceDate: dateStr },
          {
            $set: {
              status: resolvedStatus,
              missingDeparture: isMissingDep,
              ...(isMissingDep ? { checkOutStatus: 'missed' } : {}),
            },
          },
          { returnDocument: 'after' }
        );

        if (isMissingDep && !existing.missingDeparture) {
          await safeCreateAuditLog(AttendanceAuditLog, {
            actionType: 'MISSING_DEPARTURE_FLAGGED',
            targetType: 'attendance_record',
            targetId: String(existing._id),
            teacherId: teacher._id,
            teacherName: teacher.fullName,
            beforeState: {
              status: existing.status,
              checkInAt: existing.checkInAt,
              checkOutAt: existing.checkOutAt,
              missingDeparture: Boolean(existing.missingDeparture),
            },
            afterState: {
              status: resolvedStatus,
              checkInAt: existing.checkInAt,
              checkOutAt: null,
              missingDeparture: true,
              checkOutStatus: 'missed',
            },
            note: `Flagged Missing Departure at midnight for ${dateStr}`,
          });
        }
      }

      preservedCount += 1;
      continue;
    }

    // 2. Approved leave exists and no Arrival recorded -> Leave
    if (approvedLeave) {
      const needsLeaveUpsert =
        !existing ||
        existing.status !== 'on_leave' ||
        String(existing.leaveRequestId || '') !== String(approvedLeave._id) ||
        Boolean(existing.missingDeparture);

      if (needsLeaveUpsert) {
        const prevStatus = existing ? existing.status : null;
        const saved = await AttendanceRecord.findOneAndUpdate(
          { teacherId: teacher._id, attendanceDate: dateStr },
          {
            $set: {
              status: 'on_leave',
              leaveRequestId: approvedLeave._id,
              missingDeparture: false,
              checkOutStatus: 'pending',
              adminNote: existing?.adminNote || 'Approved leave',
            },
          },
          { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
        );

        if (prevStatus !== 'on_leave') {
          await safeCreateAuditLog(AttendanceAuditLog, {
            actionType: 'AUTO_LEAVE_MARKED',
            targetType: 'attendance_record',
            targetId: String(saved._id),
            teacherId: teacher._id,
            teacherName: teacher.fullName,
            beforeState: existing ? { status: existing.status } : null,
            afterState: {
              attendanceDate: dateStr,
              status: 'on_leave',
              leaveRequestId: String(approvedLeave._id),
            },
            note: `Marked On Leave after midnight from approved leave for ${dateStr}`,
          });
        }
      }

      leaveCount += 1;
      continue;
    }

    // 3. Neither Arrival nor approved leave exists (Pending/Rejected leaves also fall here) -> Absent
    if (!teacher.isActive || teacher.isArchived || teacher._inactiveForDate) {
      continue;
    }

    const needsAbsentUpsert =
      !existing ||
      existing.status !== 'absent' ||
      Boolean(existing.missingDeparture);

    if (needsAbsentUpsert) {
      const prevStatus = existing ? existing.status : null;
      const saved = await AttendanceRecord.findOneAndUpdate(
        { teacherId: teacher._id, attendanceDate: dateStr },
        {
          $set: {
            status: 'absent',
            leaveRequestId: null,
            missingDeparture: false,
            checkOutStatus: 'pending',
            adminNote:
              existing?.adminNote ||
              'Automatically marked Absent after 12:00 AM Asia/Karachi',
          },
        },
        { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
      );

      if (prevStatus !== 'absent') {
        await safeCreateAuditLog(AttendanceAuditLog, {
          actionType: 'AUTO_ABSENCE_PROCESSED',
          targetType: 'attendance_record',
          targetId: String(saved._id),
          teacherId: teacher._id,
          teacherName: teacher.fullName,
          beforeState: existing ? { status: existing.status } : null,
          afterState: {
            attendanceDate: dateStr,
            status: 'absent',
          },
          note: `Automatically marked Absent after midnight cutoff for ${dateStr}`,
        });
      }
    }

    absentCount += 1;
  }

  await AttendanceJobRun.findOneAndUpdate(
    { attendanceDate: dateStr },
    {
      $set: {
        status: 'completed',
        source,
        processedAt: now,
        absentCount,
        leaveCount,
        preservedCount,
        missingDepartureCount,
        skippedCorrectedCount,
        note: `Processed ${dateStr} PKT (${source})`,
      },
    },
    { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
  );

  return {
    attendanceDate: dateStr,
    skipped: false,
    absentCount,
    leaveCount,
    preservedCount,
    missingDepartureCount,
    skippedCorrectedCount,
  };
};

/**
 * Recovers any completed Asia/Karachi dates missed while the backend was offline.
 */
const runPendingMidnightCatchUp = async ({
  now = new Date(),
  source = 'catchup',
  maxCatchUpDays = 60,
  lateThresholdTime = '16:00',
  models = getDefaultModels(),
} = {}) => {
  const { AttendanceJobRun } = models;
  const todayPKT = getKarachiDateString(now);
  const yesterdayPKT = addDaysDateString(todayPKT, -1);

  if (!yesterdayPKT) {
    return { processedDates: [], results: [] };
  }

  const lastCompletedRun = await AttendanceJobRun.findOne({
    status: 'completed',
    attendanceDate: { $lte: yesterdayPKT },
  })
    .sort({ attendanceDate: -1 })
    .lean();

  const datesToProcess = [];

  if (lastCompletedRun) {
    let cursor = addDaysDateString(lastCompletedRun.attendanceDate, 1);
    while (cursor && cursor <= yesterdayPKT && datesToProcess.length < maxCatchUpDays) {
      datesToProcess.push(cursor);
      cursor = addDaysDateString(cursor, 1);
    }
  } else {
    // First initialization: process yesterday only so prior un-tracked months aren't polluted
    datesToProcess.push(yesterdayPKT);
  }

  const results = [];
  for (const dateStr of datesToProcess) {
    const res = await processCompletedAttendanceDate(dateStr, {
      now,
      source: dateStr === yesterdayPKT && source === 'scheduler' ? 'scheduler' : source,
      lateThresholdTime,
      models,
    });
    results.push(res);
  }

  return {
    processedDates: datesToProcess,
    results,
  };
};

const runCatchUpSerialized = async (source = 'catchup') => {
  if (!isDatabaseConnected()) return null;
  if (activeRunPromise) {
    return activeRunPromise;
  }

  activeRunPromise = runPendingMidnightCatchUp({ source })
    .then((summary) => {
      if (summary.processedDates.length > 0) {
        console.log(
          `[AttendanceScheduler] Processed Asia/Karachi date(s): ${summary.processedDates.join(', ')}`
        );
      }
      return summary;
    })
    .catch((err) => {
      console.error('[AttendanceScheduler] Error during midnight/catch-up run:', err.message);
      return null;
    })
    .finally(() => {
      activeRunPromise = null;
    });

  return activeRunPromise;
};

const scheduleNextMidnightRun = () => {
  if (midnightTimer) {
    clearTimeout(midnightTimer);
    midnightTimer = null;
  }

  const waitMs = getMsUntilNextKarachiMidnight(new Date(), 5000);
  midnightTimer = setTimeout(async () => {
    await runCatchUpSerialized('scheduler');
    scheduleNextMidnightRun();
  }, waitMs);

  if (typeof midnightTimer.unref === 'function') {
    midnightTimer.unref();
  }
};

const handleDatabaseConnected = () => {
  void runCatchUpSerialized('catchup');
};

const startAttendanceScheduler = () => {
  if (!listenersAttached) {
    mongoose.connection.on('connected', handleDatabaseConnected);
    mongoose.connection.on('reconnected', handleDatabaseConnected);
    listenersAttached = true;
  }

  scheduleNextMidnightRun();

  // Safeguard poll every 15 minutes in case OS sleep/clock drift delays a timeout
  if (!periodicCheckTimer) {
    periodicCheckTimer = setInterval(() => {
      void runCatchUpSerialized('catchup');
    }, 15 * 60 * 1000);
    if (typeof periodicCheckTimer.unref === 'function') {
      periodicCheckTimer.unref();
    }
  }

  if (isDatabaseConnected()) {
    void runCatchUpSerialized('catchup');
  }
};

const stopAttendanceScheduler = () => {
  if (midnightTimer) {
    clearTimeout(midnightTimer);
    midnightTimer = null;
  }
  if (periodicCheckTimer) {
    clearInterval(periodicCheckTimer);
    periodicCheckTimer = null;
  }
  if (listenersAttached) {
    mongoose.connection.off('connected', handleDatabaseConnected);
    mongoose.connection.off('reconnected', handleDatabaseConnected);
    listenersAttached = false;
  }
};

module.exports = {
  processCompletedAttendanceDate,
  runPendingMidnightCatchUp,
  startAttendanceScheduler,
  stopAttendanceScheduler,
};
