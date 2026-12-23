const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');

const {
  TIMEZONE,
  getKarachiDateString,
  isLateCheckIn,
  isEarlyDeparture,
  buildKarachiDateTime,
  addDaysDateString,
  getMsUntilNextKarachiMidnight,
} = require('../utils/attendanceTime');

const {
  computePinDigest,
  hashPin,
  verifyPinHash,
  signTeacherKioskToken,
  verifyTeacherKioskToken,
} = require('../utils/pinSecurity');

const {
  adminCorrectAttendanceSchema,
  createLeaveRequestSchema,
} = require('../validators/attendance.validator');

const {
  processCompletedAttendanceDate,
  runPendingMidnightCatchUp,
} = require('../services/attendanceScheduler.service');

const AttendanceTeacher = require('../models/AttendanceTeacher.model');
const AttendanceRecord = require('../models/AttendanceRecord.model');
const AttendanceCorrectionRequest = require('../models/AttendanceCorrectionRequest.model');
const AttendanceSettings = require('../models/AttendanceSettings.model');
const LeaveRequest = require('../models/LeaveRequest.model');
const AttendanceAuditLog = require('../models/AttendanceAuditLog.model');
const attendancePublicService = require('../services/attendancePublic.service');
const attendanceAdminService = require('../services/attendanceAdmin.service');

/**
 * Minimal in-memory Mongoose-compatible query harness for controlled
 * scheduler & service testing without touching production Atlas records.
 */
function createInMemoryModels(seed = {}) {
  const stores = {
    teachers: [...(seed.teachers || [])],
    records: [...(seed.records || [])],
    leaves: [...(seed.leaves || [])],
    audits: [...(seed.audits || [])],
    jobRuns: [...(seed.jobRuns || [])],
  };

  const matchFilter = (doc, filter = {}) => {
    for (const [k, v] of Object.entries(filter)) {
      const dv = doc[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && !(v instanceof mongoose.Types.ObjectId)) {
        if ('$ne' in v && String(dv) === String(v.$ne)) return false;
        if ('$in' in v && !v.$in.map(String).includes(String(dv))) return false;
        if ('$lte' in v && !(dv <= v.$lte)) return false;
        if ('$gte' in v && !(dv >= v.$gte)) return false;
        continue;
      }
      if (String(dv) !== String(v)) return false;
    }
    return true;
  };

  const makeQuery = (rows) => {
    let result = rows.map((r) => ({ ...r }));
    const q = {
      sort(spec) {
        const [[field, dir]] = Object.entries(spec);
        result.sort((a, b) => {
          if (a[field] === b[field]) return 0;
          return (a[field] > b[field] ? 1 : -1) * (dir >= 0 ? 1 : -1);
        });
        return q;
      },
      lean() {
        return Promise.resolve(result);
      },
      exec() {
        return Promise.resolve(result);
      },
      then(resolve, reject) {
        return Promise.resolve(result).then(resolve, reject);
      },
    };
    return q;
  };

  const makeSingleQuery = (rows) => {
    let result = rows.map((r) => ({ ...r }));
    const q = {
      sort(spec) {
        const [[field, dir]] = Object.entries(spec);
        result.sort((a, b) => {
          if (a[field] === b[field]) return 0;
          return (a[field] > b[field] ? 1 : -1) * (dir >= 0 ? 1 : -1);
        });
        return q;
      },
      lean() {
        return Promise.resolve(result[0] ? { ...result[0] } : null);
      },
      then(resolve, reject) {
        return Promise.resolve(result[0] ? { ...result[0] } : null).then(resolve, reject);
      },
    };
    return q;
  };

  const makeModel = (storeName, uniqueKeys = []) => ({
    find(filter = {}) {
      return makeQuery(stores[storeName].filter((d) => matchFilter(d, filter)));
    },
    findOne(filter = {}) {
      return makeSingleQuery(stores[storeName].filter((d) => matchFilter(d, filter)));
    },
    async findOneAndUpdate(filter, update, options = {}) {
      let idx = stores[storeName].findIndex((d) => matchFilter(d, filter));
      if (idx === -1) {
        if (!options.upsert) return null;
        const created = {
          _id: new mongoose.Types.ObjectId(),
          ...filter,
          ...(update.$set || {}),
        };
        for (const key of uniqueKeys) {
          const dup = stores[storeName].some((d) =>
            key.every((k) => String(d[k]) === String(created[k]))
          );
          if (dup) {
            throw new Error(`E11000 duplicate key on ${storeName}`);
          }
        }
        stores[storeName].push(created);
        return { ...created };
      }
      stores[storeName][idx] = {
        ...stores[storeName][idx],
        ...(update.$set || {}),
      };
      return { ...stores[storeName][idx] };
    },
    async create(doc) {
      const created = {
        _id: new mongoose.Types.ObjectId(),
        createdAt: new Date(),
        ...doc,
      };
      stores[storeName].push(created);
      return { ...created };
    },
  });

  return {
    stores,
    models: {
      AttendanceTeacher: makeModel('teachers'),
      AttendanceRecord: makeModel('records', [['teacherId', 'attendanceDate']]),
      LeaveRequest: makeModel('leaves'),
      AttendanceAuditLog: makeModel('audits'),
      AttendanceJobRun: makeModel('jobRuns', [['attendanceDate']]),
    },
  };
}

test('Asia/Karachi Time Policy: 4:00 PM is Present, 4:01 PM is Late, UTC midnight boundary', () => {
  assert.equal(TIMEZONE, 'Asia/Karachi');

  const before4pm = new Date('2026-05-10T15:30:00+05:00');
  const exact4pm = new Date('2026-05-10T16:00:00+05:00');
  const exact4pm59s = new Date('2026-05-10T16:00:59+05:00');
  const at401pm = new Date('2026-05-10T16:01:00+05:00');

  assert.equal(isLateCheckIn(before4pm, '16:00'), false);
  assert.equal(isLateCheckIn(exact4pm, '16:00'), false);
  assert.equal(isLateCheckIn(exact4pm59s, '16:00'), false);
  assert.equal(isLateCheckIn(at401pm, '16:00'), true);

  assert.equal(isEarlyDeparture(new Date('2026-05-10T18:59:00+05:00'), '19:00'), true);
  assert.equal(isEarlyDeparture(new Date('2026-05-10T19:00:00+05:00'), '19:00'), false);

  // 18:59:59 UTC is 23:59:59 PKT (same date); 19:00:00 UTC is 00:00:00 PKT (next date)
  assert.equal(getKarachiDateString(new Date('2026-05-10T18:59:59Z')), '2026-05-10');
  assert.equal(getKarachiDateString(new Date('2026-05-10T19:00:00Z')), '2026-05-11');

  assert.equal(addDaysDateString('2026-05-01', -1), '2026-04-30');
  assert.equal(addDaysDateString('2026-05-01', 3), '2026-05-04');

  const built = buildKarachiDateTime('2026-05-10', '15:10');
  assert.equal(built.toISOString(), '2026-05-10T10:10:00.000Z');

  const ms = getMsUntilNextKarachiMidnight(new Date('2026-05-10T23:59:50+05:00'), 5000);
  assert.ok(ms >= 14000 && ms <= 16000, `Expected ~15s until midnight+buffer, got ${ms}`);
});

test('PIN Security: bcrypt salted hash, JWT kiosk scope, and schema sanitization', async () => {
  const hash = await hashPin('4829');
  assert.notEqual(hash, '4829');
  assert.ok(await verifyPinHash('4829', hash));
  assert.equal(await verifyPinHash('0000', hash), false);

  const teacher = new AttendanceTeacher({
    _id: new mongoose.Types.ObjectId(),
    facultyId: 'SPNW-F01',
    fullName: 'Ayesha Khan',
    designation: 'Senior Instructor',
    pinHash: hash,
    pinDigest: 'digest-abc',
    isActive: true,
    isArchived: false,
  });

  const pub = teacher.toPublicSummary();
  const adm = teacher.toAdminObject();
  assert.equal(pub.pinHash, undefined);
  assert.equal(pub.pinDigest, undefined);
  assert.equal(adm.pinHash, undefined);
  assert.equal(adm.pinDigest, undefined);

  const token = signTeacherKioskToken(teacher);
  const decoded = verifyTeacherKioskToken(token);
  assert.equal(decoded.id, teacher._id.toString());
  assert.equal(decoded.purpose, 'attendance_kiosk');
});

test('Validators: Leave request & Admin manual correction require reason and valid formats', () => {
  const badCorrection = adminCorrectAttendanceSchema.safeParse({
    teacherId: '660000000000000000000001',
    attendanceDate: '2026-05-10',
    status: 'present',
    reason: '',
  });
  assert.equal(badCorrection.success, false);

  const goodCorrection = adminCorrectAttendanceSchema.safeParse({
    teacherId: '660000000000000000000001',
    attendanceDate: '2026-05-10',
    arrivalTime: '15:15',
    departureTime: '19:05',
    reason: 'Biometric terminal offline at 3:15 PM',
  });
  assert.equal(goodCorrection.success, true);

  const leaveDefaultCategory = createLeaveRequestSchema.safeParse({
    startDate: '2026-05-12',
    endDate: '2026-05-13',
    reason: 'Family commitment',
  });
  assert.equal(leaveDefaultCategory.success, true);
  assert.equal(leaveDefaultCategory.data.category, 'casual');
});

test('Automatic Absence Scheduler: Present/Late preserved, Missing Departure flagged, Approved Leave -> Leave, Pending/Rejected/None -> Absent, Protected Admin Corrections & Idempotency', async () => {
  const tPresent = new mongoose.Types.ObjectId();
  const tMissingDep = new mongoose.Types.ObjectId();
  const tApprovedLeave = new mongoose.Types.ObjectId();
  const tPendingLeave = new mongoose.Types.ObjectId();
  const tRejectedLeave = new mongoose.Types.ObjectId();
  const tNoRecord = new mongoose.Types.ObjectId();
  const tAdminCorrected = new mongoose.Types.ObjectId();

  const targetDate = '2026-05-10';
  const afterMidnightNow = new Date('2026-05-11T00:05:00+05:00');
  const createdBefore = new Date('2026-05-01T10:00:00+05:00');

  const { stores, models } = createInMemoryModels({
    teachers: [
      { _id: tPresent, fullName: 'Present Teacher', isActive: true, isArchived: false, createdAt: createdBefore },
      { _id: tMissingDep, fullName: 'Missing Dep Teacher', isActive: true, isArchived: false, createdAt: createdBefore },
      { _id: tApprovedLeave, fullName: 'Approved Leave Teacher', isActive: true, isArchived: false, createdAt: createdBefore },
      { _id: tPendingLeave, fullName: 'Pending Leave Teacher', isActive: true, isArchived: false, createdAt: createdBefore },
      { _id: tRejectedLeave, fullName: 'Rejected Leave Teacher', isActive: true, isArchived: false, createdAt: createdBefore },
      { _id: tNoRecord, fullName: 'Absent Teacher', isActive: true, isArchived: false, createdAt: createdBefore },
      { _id: tAdminCorrected, fullName: 'Corrected Teacher', isActive: true, isArchived: false, createdAt: createdBefore },
    ],
    records: [
      {
        _id: new mongoose.Types.ObjectId(),
        teacherId: tPresent,
        attendanceDate: targetDate,
        status: 'present',
        checkInAt: new Date('2026-05-10T15:10:00+05:00'),
        checkOutAt: new Date('2026-05-10T19:05:00+05:00'),
        checkOutStatus: 'checked_out',
        missingDeparture: false,
        isCorrected: false,
      },
      {
        _id: new mongoose.Types.ObjectId(),
        teacherId: tMissingDep,
        attendanceDate: targetDate,
        status: 'late',
        checkInAt: new Date('2026-05-10T16:15:00+05:00'),
        checkOutAt: null,
        checkOutStatus: 'pending',
        missingDeparture: false,
        isCorrected: false,
      },
      {
        _id: new mongoose.Types.ObjectId(),
        teacherId: tAdminCorrected,
        attendanceDate: targetDate,
        status: 'present',
        checkInAt: new Date('2026-05-10T15:00:00+05:00'),
        checkOutAt: null,
        checkOutStatus: 'pending',
        missingDeparture: false,
        isCorrected: true,
        adminNote: 'Admin approved half-day exemption',
      },
    ],
    leaves: [
      {
        _id: new mongoose.Types.ObjectId(),
        teacherId: tApprovedLeave,
        status: 'approved',
        startDate: '2026-05-09',
        endDate: '2026-05-11',
      },
      {
        _id: new mongoose.Types.ObjectId(),
        teacherId: tPendingLeave,
        status: 'pending',
        startDate: '2026-05-10',
        endDate: '2026-05-10',
      },
      {
        _id: new mongoose.Types.ObjectId(),
        teacherId: tRejectedLeave,
        status: 'rejected',
        startDate: '2026-05-10',
        endDate: '2026-05-10',
      },
    ],
  });

  // Trying to process an un-ended date must skip safely
  const unended = await processCompletedAttendanceDate('2026-05-11', {
    now: afterMidnightNow,
    models,
  });
  assert.equal(unended.skipped, true);
  assert.equal(unended.reason, 'DATE_NOT_ENDED');

  // First midnight run
  const summary1 = await processCompletedAttendanceDate(targetDate, {
    now: afterMidnightNow,
    models,
  });
  assert.equal(summary1.skipped, false);
  assert.equal(summary1.preservedCount, 2); // tPresent + tMissingDep
  assert.equal(summary1.missingDepartureCount, 2); // tMissingDep + tAdminCorrected
  assert.equal(summary1.leaveCount, 1); // tApprovedLeave
  assert.equal(summary1.absentCount, 3); // tPendingLeave + tRejectedLeave + tNoRecord
  assert.equal(summary1.skippedCorrectedCount, 1); // tAdminCorrected

  const recByTeacher = new Map(stores.records.map((r) => [String(r.teacherId), r]));
  assert.equal(recByTeacher.get(String(tPresent)).status, 'present');
  assert.equal(recByTeacher.get(String(tMissingDep)).status, 'late'); // preserved Late, NOT Absent!
  assert.equal(recByTeacher.get(String(tMissingDep)).missingDeparture, true);
  assert.equal(recByTeacher.get(String(tMissingDep)).checkOutStatus, 'missed');
  assert.equal(recByTeacher.get(String(tApprovedLeave)).status, 'on_leave');
  assert.equal(recByTeacher.get(String(tPendingLeave)).status, 'absent');
  assert.equal(recByTeacher.get(String(tRejectedLeave)).status, 'absent');
  assert.equal(recByTeacher.get(String(tNoRecord)).status, 'absent');
  assert.equal(recByTeacher.get(String(tAdminCorrected)).status, 'present');
  assert.equal(recByTeacher.get(String(tAdminCorrected)).missingDeparture, false);

  const auditCountAfterRun1 = stores.audits.length;
  assert.equal(auditCountAfterRun1, 5); // 1 missing dep + 1 leave + 3 absent

  // Idempotency: re-running same date creates 0 duplicate attendance or audit records
  const summary2 = await processCompletedAttendanceDate(targetDate, {
    now: afterMidnightNow,
    models,
  });
  assert.equal(summary2.absentCount, 3);
  assert.equal(stores.records.length, 7);
  assert.equal(stores.audits.length, auditCountAfterRun1);
});

test('Offline Server Restart Recovery: catches up all missed dates up to yesterday PKT', async () => {
  const tId = new mongoose.Types.ObjectId();
  const { stores, models } = createInMemoryModels({
    teachers: [
      {
        _id: tId,
        fullName: 'Catchup Teacher',
        isActive: true,
        isArchived: false,
        createdAt: new Date('2026-04-20T10:00:00+05:00'),
      },
    ],
    jobRuns: [
      {
        _id: new mongoose.Types.ObjectId(),
        attendanceDate: '2026-05-01',
        status: 'completed',
      },
    ],
  });

  // Server comes online on May 5 PKT -> should recover May 2, 3, 4 (NOT May 5)
  const res = await runPendingMidnightCatchUp({
    now: new Date('2026-05-05T09:15:00+05:00'),
    source: 'catchup',
    models,
  });

  assert.deepEqual(res.processedDates, ['2026-05-02', '2026-05-03', '2026-05-04']);
  assert.equal(stores.records.filter((r) => r.status === 'absent').length, 3);
  assert.equal(stores.jobRuns.length, 4);

  // Immediate restart recovery call is a no-op
  const res2 = await runPendingMidnightCatchUp({
    now: new Date('2026-05-05T09:20:00+05:00'),
    source: 'catchup',
    models,
  });
  assert.deepEqual(res2.processedDates, []);
});

test('Public Service: Arrival, Departure, Duplicate Prevention, Lockout & Deactivation via Model Mocks', async (t) => {
  const teacherId = new mongoose.Types.ObjectId();
  const pinHash = await hashPin('1234');
  let savedRecord = null;
  let teacherFailures = 0;
  let teacherLockedUntil = null;

  const mockTeacherDoc = new AttendanceTeacher({
    _id: teacherId,
    facultyId: 'SPNW-F01',
    fullName: 'Bilal Ahmad',
    designation: 'Instructor',
    pinHash,
    isActive: true,
    isArchived: false,
    failedPinAttempts: 0,
    pinLockedUntil: null,
  });
  mockTeacherDoc.save = async function saveStub() {
    teacherFailures = this.failedPinAttempts;
    teacherLockedUntil = this.pinLockedUntil;
    return this;
  };

  t.mock.method(AttendanceTeacher, 'findById', () => ({
    select() {
      return {
        exec: async () => mockTeacherDoc,
      };
    },
  }));
  t.mock.method(AttendanceRecord, 'findOne', () => ({
    lean: async () => savedRecord,
    then(resolve, reject) {
      return Promise.resolve(savedRecord).then(resolve, reject);
    },
  }));
  t.mock.method(AttendanceRecord, 'find', () => ({
    sort() {
      return {
        limit() {
          return { lean: async () => (savedRecord ? [savedRecord] : []) };
        },
      };
    },
  }));
  t.mock.method(AttendanceRecord, 'create', async (doc) => {
    savedRecord = {
      _id: new mongoose.Types.ObjectId(),
      ...doc,
      async save() {
        savedRecord = this;
        return this;
      },
    };
    return savedRecord;
  });
  t.mock.method(LeaveRequest, 'findOne', () => ({
    lean: async () => null,
  }));
  t.mock.method(LeaveRequest, 'find', () => ({
    sort() {
      return {
        limit() {
          return { lean: async () => [] };
        },
      };
    },
  }));

  // 1. Wrong PIN x5 triggers 15-min lockout
  for (let i = 1; i <= 5; i++) {
    await assert.rejects(
      () =>
        attendancePublicService.verifyTeacherPin(
          { teacherId: teacherId.toString(), pin: '9999' },
          new Date('2026-05-10T15:00:00+05:00')
        ),
      (err) => err.statusCode === 401
    );
  }
  assert.equal(teacherFailures, 5);
  assert.ok(teacherLockedUntil instanceof Date);

  await assert.rejects(
    () =>
      attendancePublicService.verifyTeacherPin(
        { teacherId: teacherId.toString(), pin: '1234' },
        new Date('2026-05-10T15:05:00+05:00')
      ),
    (err) => err.statusCode === 429
  );

  // Clear lockout after expiry & verify right PIN resets attempts
  mockTeacherDoc.pinLockedUntil = new Date('2026-05-10T15:15:00+05:00');
  const verified = await attendancePublicService.verifyTeacherPin(
    { teacherId: teacherId.toString(), pin: '1234' },
    new Date('2026-05-10T15:20:00+05:00')
  );
  assert.ok(verified.teacherActionToken);
  assert.equal(teacherFailures, 0);

  // 2. Departure before Arrival rejected
  await assert.rejects(
    () =>
      attendancePublicService.markCheckOut(
        mockTeacherDoc,
        {},
        new Date('2026-05-10T19:00:00+05:00')
      ),
    (err) => err.statusCode === 400
  );

  // 3. Arrival at exact 4:00 PM PKT -> Present
  const afterArrival = await attendancePublicService.markCheckIn(
    mockTeacherDoc,
    {},
    new Date('2026-05-10T16:00:00+05:00')
  );
  assert.equal(afterArrival.today.status, 'present');
  assert.equal(afterArrival.today.canMarkArrival, false);
  assert.equal(afterArrival.today.canMarkDeparture, true);

  // 4. Duplicate Arrival rejected
  await assert.rejects(
    () =>
      attendancePublicService.markCheckIn(
        mockTeacherDoc,
        {},
        new Date('2026-05-10T16:05:00+05:00')
      ),
    (err) => err.statusCode === 409
  );

  // 5. Departure after Arrival succeeds, disables both actions
  const afterDeparture = await attendancePublicService.markCheckOut(
    mockTeacherDoc,
    {},
    new Date('2026-05-10T19:02:00+05:00')
  );
  assert.equal(afterDeparture.today.status, 'present');
  assert.equal(afterDeparture.today.canMarkArrival, false);
  assert.equal(afterDeparture.today.canMarkDeparture, false);
  assert.equal(afterDeparture.today.isCompleted, true);

  // 6. Duplicate Departure rejected
  await assert.rejects(
    () =>
      attendancePublicService.markCheckOut(
        mockTeacherDoc,
        {},
        new Date('2026-05-10T19:10:00+05:00')
      ),
    (err) => err.statusCode === 409
  );

  // 7. Deactivated teacher denied
  mockTeacherDoc.isActive = false;
  await assert.rejects(
    () =>
      attendancePublicService.verifyTeacherPin(
        { teacherId: teacherId.toString(), pin: '1234' },
        new Date('2026-05-11T15:00:00+05:00')
      ),
    (err) => err.statusCode === 403
  );
});

test('Admin Manual Correction: updates AttendanceRecord, preserves originalSnapshot & logs Audit', async (t) => {
  const teacherId = new mongoose.Types.ObjectId();
  const admin = { _id: new mongoose.Types.ObjectId(), name: 'Principal Admin' };
  let auditCreated = null;

  const existingRecord = {
    _id: new mongoose.Types.ObjectId(),
    teacherId,
    attendanceDate: '2026-05-09',
    status: 'absent',
    checkInAt: null,
    checkOutAt: null,
    checkOutStatus: 'pending',
    missingDeparture: false,
    isEarlyDeparture: false,
    originalSnapshot: null,
    adminNote: 'Automatically marked Absent after 12:00 AM Asia/Karachi',
    async save() {
      return this;
    },
    toObject() {
      return { ...this };
    },
  };

  t.mock.method(AttendanceTeacher, 'findById', async () => ({
    _id: teacherId,
    fullName: 'Sara Tariq',
  }));
  t.mock.method(AttendanceRecord, 'findOne', async () => existingRecord);
  t.mock.method(AttendanceAuditLog, 'create', async (doc) => {
    auditCreated = doc;
    return doc;
  });

  const updated = await attendanceAdminService.correctAttendanceRecord(
    {
      teacherId: teacherId.toString(),
      attendanceDate: '2026-05-09',
      arrivalTime: '16:15',
      reason: 'Teacher arrived late but power outage prevented tablet sign-in',
    },
    admin,
    '127.0.0.1'
  );

  assert.equal(updated.status, 'late');
  assert.equal(updated.isCorrected, true);
  assert.equal(updated.missingDeparture, true);
  assert.equal(updated.checkOutStatus, 'missed');
  assert.equal(updated.originalSnapshot.status, 'absent');
  assert.equal(auditCreated.actionType, 'ATTENDANCE_CORRECTED');
  assert.equal(auditCreated.actorName, 'Principal Admin');
  assert.equal(auditCreated.note, 'Teacher arrived late but power outage prevented tablet sign-in');
});

test('Leave Workflow: conflict check, cancel pending only, unauthorized cancel prevention & admin review', async (t) => {
  const teacherId = new mongoose.Types.ObjectId();
  const otherTeacherId = new mongoose.Types.ObjectId();
  const mockTeacher = {
    _id: teacherId,
    facultyId: 'SPNW-F02',
    fullName: 'Hina Usman',
    designation: 'Instructor',
    photoUrl: '',
    toPublicSummary() {
      return {
        id: teacherId.toString(),
        facultyId: this.facultyId,
        fullName: this.fullName,
        designation: this.designation,
        photoUrl: '',
      };
    },
  };

  let createdLeave = null;
  let hasOverlap = false;

  t.mock.method(LeaveRequest, 'exists', async () => hasOverlap);
  t.mock.method(LeaveRequest, 'create', async (doc) => {
    createdLeave = {
      _id: new mongoose.Types.ObjectId(),
      ...doc,
      async save() {
        return this;
      },
    };
    return createdLeave;
  });
  t.mock.method(AttendanceRecord, 'findOne', () => ({ lean: async () => null }));
  t.mock.method(AttendanceRecord, 'find', () => ({
    sort() {
      return { limit() { return { lean: async () => [] }; } };
    },
  }));
  t.mock.method(LeaveRequest, 'findOne', (filter) => {
    const match =
      filter._id &&
      createdLeave &&
      String(filter._id) === String(createdLeave._id) &&
      String(filter.teacherId) === String(teacherId)
        ? createdLeave
        : null;
    return {
      lean: async () => match,
      then(resolve, reject) {
        return Promise.resolve(match).then(resolve, reject);
      },
    };
  });
  t.mock.method(LeaveRequest, 'find', () => ({
    sort() {
      return { limit() { return { lean: async () => (createdLeave ? [createdLeave] : []) }; } };
    },
  }));

  // 1. Submit valid leave request
  await attendancePublicService.submitLeaveRequest(mockTeacher, {
    startDate: '2026-05-20',
    endDate: '2026-05-21',
    reason: 'Medical checkup',
  });
  assert.equal(createdLeave.status, 'pending');
  assert.equal(createdLeave.totalDays, 2);

  // 2. Reject overlapping leave request
  hasOverlap = true;
  await assert.rejects(
    () =>
      attendancePublicService.submitLeaveRequest(mockTeacher, {
        startDate: '2026-05-21',
        endDate: '2026-05-22',
        reason: 'Overlap test',
      }),
    (err) => err.statusCode === 409
  );
  hasOverlap = false;

  // 3. Another teacher cannot cancel Hina's leave
  await assert.rejects(
    () =>
      attendancePublicService.cancelLeaveRequest(
        { ...mockTeacher, _id: otherTeacherId },
        createdLeave._id.toString()
      ),
    (err) => err.statusCode === 404
  );

  // 4. Approved leave cannot be self-cancelled by teacher
  createdLeave.status = 'approved';
  await assert.rejects(
    () =>
      attendancePublicService.cancelLeaveRequest(
        mockTeacher,
        createdLeave._id.toString()
      ),
    (err) => err.statusCode === 400
  );

  // 5. Pending leave CAN be cancelled by owner
  createdLeave.status = 'pending';
  await attendancePublicService.cancelLeaveRequest(
    mockTeacher,
    createdLeave._id.toString()
  );
  assert.equal(createdLeave.status, 'cancelled');
});

test('CSV Export: exports Daily & Monthly Attendance with Arrival, Departure, Missing Departure columns', async (t) => {
  const teacherId = new mongoose.Types.ObjectId();
  t.mock.method(AttendanceTeacher, 'find', () => ({
    sort() {
      return {
        lean: async () => [
          {
            _id: teacherId,
            facultyId: 'SPNW-F01',
            fullName: 'Zainab, Jr.',
            designation: 'Instructor',
            photoUrl: '',
            isActive: true,
            isArchived: false,
          },
        ],
      };
    },
  }));
  t.mock.method(AttendanceRecord, 'find', () => ({
    populate() {
      return {
        lean: async () => [
          {
            _id: new mongoose.Types.ObjectId(),
            teacherId: { _id: teacherId },
            attendanceDate: '2026-05-10',
            status: 'present',
            checkInAt: new Date('2026-05-10T15:10:00+05:00'),
            checkOutAt: null,
            missingDeparture: true,
            adminNote: 'Afternoon shift',
          },
        ],
      };
    },
    lean: async () => [
      {
        _id: new mongoose.Types.ObjectId(),
        teacherId,
        attendanceDate: '2026-05-10',
        status: 'present',
        checkInAt: new Date('2026-05-10T15:10:00+05:00'),
        checkOutAt: null,
        missingDeparture: true,
      },
    ],
  }));
  t.mock.method(LeaveRequest, 'find', () => ({
    lean: async () => [],
  }));

  const dailyCsv = await attendanceAdminService.exportReportCsv({
    type: 'daily',
    date: '2026-05-10',
  });
  assert.match(dailyCsv, /Arrival,Departure,Status,Missing Departure/);
  assert.match(dailyCsv, /"Zainab, Jr\."/);
  assert.match(dailyCsv, /present,Yes,Afternoon shift/);

  const monthlyCsv = await attendanceAdminService.exportReportCsv({
    type: 'monthly',
    month: '2026-05',
  });
  assert.match(monthlyCsv, /Month,Faculty ID,Teacher Name,Present,Late,Absent,On Leave,Missing Departure/);
  assert.match(monthlyCsv, /2026-05,SPNW-F01,"Zainab, Jr\.",1,0,0,0,1/);
});

test('Optional GPS: allows check-in/out without GPS, marks unverified without campus coords, and validates when campus coords exist', async (t) => {
  const teacherId = new mongoose.Types.ObjectId();
  const mockTeacher = {
    _id: teacherId,
    facultyId: 'SPNW-F05',
    fullName: 'Bilal Khan',
    designation: 'Instructor',
    photoUrl: '',
    isActive: true,
    isArchived: false,
    toPublicSummary() {
      return {
        id: teacherId.toString(),
        facultyId: this.facultyId,
        fullName: this.fullName,
        designation: this.designation,
        photoUrl: this.photoUrl,
      };
    },
  };

  let settingsDoc = {
    campusName: 'SPNW Educational Palace',
    campusLatitude: null,
    campusLongitude: null,
    allowedRadiusMeters: 150,
    maxGpsAccuracyMeters: 75,
    expectedArrivalTime: '15:00',
    lateThresholdTime: '16:00',
    expectedDepartureTime: '19:00',
    timezone: 'Asia/Karachi',
  };

  let savedRecord = null;

  t.mock.method(AttendanceSettings, 'findOne', async () => settingsDoc);
  t.mock.method(LeaveRequest, 'findOne', () => ({ lean: async () => null }));
  t.mock.method(LeaveRequest, 'find', () => ({
    sort() { return { limit() { return { lean: async () => [] }; } }; },
  }));
  t.mock.method(AttendanceCorrectionRequest, 'find', () => ({
    sort() { return { limit() { return { lean: async () => [] }; } }; },
  }));
  t.mock.method(AttendanceRecord, 'findOne', () => ({
    lean: async () => (savedRecord ? { ...savedRecord } : null),
    then(resolve, reject) { return Promise.resolve(savedRecord).then(resolve, reject); },
  }));
  t.mock.method(AttendanceRecord, 'find', () => ({
    sort() { return { limit() { return { lean: async () => (savedRecord ? [{ ...savedRecord }] : []) }; } }; },
  }));
  t.mock.method(AttendanceRecord, 'create', async (doc) => {
    savedRecord = {
      _id: new mongoose.Types.ObjectId(),
      ...doc,
      async save() { return this; },
    };
    return savedRecord;
  });

  // 1. Check-in without GPS succeeds with method 'unavailable'
  await attendancePublicService.markCheckIn(
    mockTeacher,
    {},
    new Date('2026-05-12T15:10:00+05:00')
  );
  assert.equal(savedRecord.checkInGps.method, 'unavailable');
  assert.equal(savedRecord.checkInGps.status, 'unavailable');
  assert.equal(savedRecord.checkInGps.verifiedAt, null);

  // 2. Check-out with GPS when campus coords are unset succeeds as 'unverified_gps'
  await attendancePublicService.markCheckOut(
    mockTeacher,
    { gps: { lat: 33.98, lng: 71.44, accuracy: 20 } },
    new Date('2026-05-12T19:05:00+05:00')
  );
  assert.equal(savedRecord.checkOutGps.method, 'unverified_gps');
  assert.equal(savedRecord.checkOutGps.status, 'unverified');
  assert.equal(savedRecord.checkOutGps.verifiedAt, null);

  // 3. With campus coords configured: outside radius rejected, inside radius verified
  savedRecord = null;
  settingsDoc = {
    ...settingsDoc,
    campusLatitude: 33.985,
    campusLongitude: 71.445,
    allowedRadiusMeters: 150,
  };
  await assert.rejects(
    () =>
      attendancePublicService.markCheckIn(
        mockTeacher,
        { gps: { lat: 34.05, lng: 71.55, accuracy: 15 } },
        new Date('2026-05-13T15:10:00+05:00')
      ),
    (err) => err.statusCode === 400
  );
  await attendancePublicService.markCheckIn(
    mockTeacher,
    { gps: { lat: 33.985, lng: 71.445, accuracy: 15 } },
    new Date('2026-05-13T15:10:00+05:00')
  );
  assert.equal(savedRecord.checkInGps.method, 'gps');
  assert.equal(savedRecord.checkInGps.status, 'verified');
  assert.ok(savedRecord.checkInGps.verifiedAt instanceof Date);
});

test('Correction Requests: ownership, duplicate prevention, teacher cancel, admin approve/reject & audit trail', async (t) => {
  const teacherId = new mongoose.Types.ObjectId();
  const otherTeacherId = new mongoose.Types.ObjectId();
  const admin = { _id: new mongoose.Types.ObjectId(), name: 'SPNW Admin' };
  const mockTeacher = {
    _id: teacherId,
    facultyId: 'SPNW-F08',
    fullName: 'Ayesha Noor',
    designation: 'Instructor',
    photoUrl: '',
    isActive: true,
    isArchived: false,
    toPublicSummary() {
      return {
        id: teacherId.toString(),
        facultyId: this.facultyId,
        fullName: this.fullName,
        designation: this.designation,
        photoUrl: this.photoUrl,
      };
    },
  };

  const missingDepRecord = {
    _id: new mongoose.Types.ObjectId(),
    teacherId,
    attendanceDate: '2026-05-14',
    status: 'present',
    checkInAt: new Date('2026-05-14T15:10:00+05:00'),
    checkOutAt: null,
    checkOutStatus: 'missed',
    missingDeparture: true,
    isEarlyDeparture: false,
    originalSnapshot: null,
    async save() { return this; },
    toObject() { return { ...this }; },
  };

  const requests = [];
  const audits = [];

  t.mock.method(AttendanceTeacher, 'findById', async () => mockTeacher);
  t.mock.method(AttendanceSettings, 'findOne', async () => ({
    expectedArrivalTime: '15:00',
    lateThresholdTime: '16:00',
    expectedDepartureTime: '19:00',
    timezone: 'Asia/Karachi',
  }));
  t.mock.method(LeaveRequest, 'findOne', () => ({ lean: async () => null }));
  t.mock.method(LeaveRequest, 'find', () => ({
    sort() { return { limit() { return { lean: async () => [] }; } }; },
  }));
  t.mock.method(AttendanceRecord, 'find', () => ({
    sort() { return { limit() { return { lean: async () => [{ ...missingDepRecord }] }; } }; },
  }));
  t.mock.method(AttendanceRecord, 'findOne', (filter = {}) => {
    const matches =
      (!filter._id || String(filter._id) === String(missingDepRecord._id)) &&
      (!filter.teacherId || String(filter.teacherId) === String(missingDepRecord.teacherId)) &&
      (!filter.attendanceDate || filter.attendanceDate === missingDepRecord.attendanceDate);
    const doc = matches ? missingDepRecord : null;
    return {
      lean: async () => (doc ? { ...doc } : null),
      then(resolve, reject) { return Promise.resolve(doc).then(resolve, reject); },
    };
  });
  t.mock.method(AttendanceCorrectionRequest, 'exists', async (filter = {}) => {
    const hit = requests.find(
      (r) =>
        String(r.teacherId) === String(filter.teacherId) &&
        r.attendanceDate === filter.attendanceDate &&
        r.status === filter.status
    );
    return hit ? { _id: hit._id } : null;
  });
  t.mock.method(AttendanceCorrectionRequest, 'create', async (doc) => {
    const created = {
      _id: new mongoose.Types.ObjectId(),
      ...doc,
      async save() { return this; },
      toObject() { return { ...this }; },
    };
    requests.push(created);
    return created;
  });
  t.mock.method(AttendanceCorrectionRequest, 'find', (filter = {}) => ({
    sort() {
      return {
        limit() {
          return {
            lean: async () =>
              requests
                .filter((r) => !filter.teacherId || String(r.teacherId) === String(filter.teacherId))
                .map((r) => ({ ...r })),
          };
        },
      };
    },
  }));
  t.mock.method(AttendanceCorrectionRequest, 'findOne', async (filter = {}) =>
    requests.find(
      (r) =>
        String(r._id) === String(filter._id) &&
        String(r.teacherId) === String(filter.teacherId)
    ) || null
  );
  t.mock.method(AttendanceCorrectionRequest, 'findById', (id) => ({
    populate() {
      const found = requests.find((r) => String(r._id) === String(id));
      if (!found) return Promise.resolve(null);
      found.teacherId = {
        _id: teacherId,
        facultyId: 'SPNW-F08',
        fullName: 'Ayesha Noor',
      };
      return Promise.resolve(found);
    },
  }));
  t.mock.method(AttendanceAuditLog, 'create', async (doc) => {
    audits.push(doc);
    return doc;
  });

  // 1. Ownership check: another teacher cannot request for Ayesha's record ID
  await assert.rejects(
    () =>
      attendancePublicService.submitCorrectionRequest(
        { ...mockTeacher, _id: otherTeacherId },
        {
          attendanceRecordId: missingDepRecord._id.toString(),
          correctionType: 'missed_check_out',
          requestedTime: '19:00',
          reason: 'Unauthorized request test',
        }
      ),
    (err) => err.statusCode === 404
  );

  // 2. Time earlier than arrival rejected
  await assert.rejects(
    () =>
      attendancePublicService.submitCorrectionRequest(mockTeacher, {
        attendanceRecordId: missingDepRecord._id.toString(),
        correctionType: 'missed_check_out',
        requestedTime: '14:30',
        reason: 'Invalid earlier time',
      }),
    (err) => err.statusCode === 400
  );

  // 3. Valid request succeeds and creates CORRECTION_REQUESTED audit
  const afterSubmit = await attendancePublicService.submitCorrectionRequest(mockTeacher, {
    attendanceRecordId: missingDepRecord._id.toString(),
    correctionType: 'missed_check_out',
    requestedTime: '19:05',
    reason: 'Forgot to tap Departure before leaving campus',
  });
  assert.equal(afterSubmit.correctionRequests.length, 1);
  assert.equal(afterSubmit.correctionRequests[0].status, 'pending');
  assert.equal(audits[0].actionType, 'CORRECTION_REQUESTED');

  // 4. Duplicate pending request prevented
  await assert.rejects(
    () =>
      attendancePublicService.submitCorrectionRequest(mockTeacher, {
        attendanceRecordId: missingDepRecord._id.toString(),
        correctionType: 'missed_check_out',
        requestedTime: '19:10',
        reason: 'Duplicate request attempt',
      }),
    (err) => err.statusCode === 409
  );

  // 5. Other teacher cannot cancel, owner CAN cancel
  const reqId = requests[0]._id.toString();
  await assert.rejects(
    () =>
      attendancePublicService.cancelCorrectionRequest(
        { ...mockTeacher, _id: otherTeacherId },
        reqId
      ),
    (err) => err.statusCode === 404
  );
  await attendancePublicService.cancelCorrectionRequest(mockTeacher, reqId);
  assert.equal(requests[0].status, 'cancelled');
  assert.equal(audits.some((a) => a.actionType === 'CORRECTION_CANCELLED'), true);

  // 6. Re-submit and test Admin reject (preserves record) vs Admin approve (updates record via service layer)
  await attendancePublicService.submitCorrectionRequest(mockTeacher, {
    attendanceRecordId: missingDepRecord._id.toString(),
    correctionType: 'missed_check_out',
    requestedTime: '19:05',
    reason: 'Re-submitted forgot check-out',
  });
  const secondReqId = requests[1]._id.toString();

  await assert.rejects(
    () =>
      attendanceAdminService.reviewCorrectionRequest(
        secondReqId,
        { decision: 'reject', adminNote: '' },
        admin
      ),
    (err) => err.statusCode === 400
  );

  await attendanceAdminService.reviewCorrectionRequest(
    secondReqId,
    { decision: 'reject', adminNote: 'Please confirm exact departure time with coordinator' },
    admin
  );
  assert.equal(missingDepRecord.checkOutAt, null);
  assert.equal(audits.some((a) => a.actionType === 'CORRECTION_REJECTED'), true);

  await attendancePublicService.submitCorrectionRequest(mockTeacher, {
    attendanceRecordId: missingDepRecord._id.toString(),
    correctionType: 'missed_check_out',
    requestedTime: '19:05',
    reason: 'Confirmed 7:05 PM departure with coordinator',
  });
  const thirdReqId = requests[2]._id.toString();
  await attendanceAdminService.reviewCorrectionRequest(
    thirdReqId,
    { decision: 'approve', adminNote: 'Verified with evening coordinator' },
    admin
  );
  assert.ok(missingDepRecord.checkOutAt instanceof Date);
  assert.equal(missingDepRecord.missingDeparture, false);
  assert.equal(missingDepRecord.isCorrected, true);
  assert.equal(missingDepRecord.checkOutStatus, 'checked_out');
  assert.equal(missingDepRecord.originalSnapshot.checkOutAt, null);
  assert.equal(audits.some((a) => a.actionType === 'ATTENDANCE_CORRECTED'), true);
  assert.equal(audits.some((a) => a.actionType === 'CORRECTION_APPROVED'), true);
});

test('PIN Security & CSV Formula Protection: preserves PIN digest/hash determinism and neutralizes formula cells', async (t) => {
  const digestA = computePinDigest('4829');
  const digestB = computePinDigest('4829');
  assert.equal(digestA, digestB);
  assert.equal(digestA.length, 64);

  const hashed = await hashPin('4829');
  assert.equal(await verifyPinHash('4829', hashed), true);
  assert.equal(await verifyPinHash('0000', hashed), false);

  const teacherId = new mongoose.Types.ObjectId();
  t.mock.method(AttendanceTeacher, 'find', () => ({
    sort() {
      return {
        lean: async () => [
          {
            _id: teacherId,
            facultyId: 'SPNW-F01',
            fullName: '=HYPERLINK("http://evil.example")',
            designation: 'Instructor',
            photoUrl: '',
            isActive: true,
            isArchived: false,
          },
        ],
      };
    },
  }));
  t.mock.method(AttendanceRecord, 'find', () => ({
    populate() { return { lean: async () => [] }; },
    lean: async () => [],
  }));
  t.mock.method(LeaveRequest, 'find', () => ({ lean: async () => [] }));

  const csv = await attendanceAdminService.exportReportCsv({
    type: 'daily',
    date: '2026-05-10',
  });
  assert.match(csv, /"'=HYPERLINK\(""http:\/\/evil\.example""\)"/);
});
