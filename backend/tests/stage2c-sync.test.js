const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');

const Teacher = require('../models/Teacher.model');
const AttendanceTeacher = require('../models/AttendanceTeacher.model');
const AttendanceRecord = require('../models/AttendanceRecord.model');
const LeaveRequest = require('../models/LeaveRequest.model');
const AttendanceCorrectionRequest = require('../models/AttendanceCorrectionRequest.model');
const AttendanceAuditLog = require('../models/AttendanceAuditLog.model');

const teacherService = require('../services/teacher.service');
const attendanceTeacherService = require('../services/attendanceTeacher.service');
const teacherController = require('../controllers/teacher.controller');
const { protect, authorizeRoles, optionalProtect } = require('../middleware/auth.middleware');

const makeIsolatedStore = () => {
  const teacherId = new mongoose.Types.ObjectId();
  const attId = new mongoose.Types.ObjectId();
  const adminId = new mongoose.Types.ObjectId();

  const state = {
    teachers: [
      {
        _id: teacherId,
        externalId: 'm-10',
        facultyGroup: 'male',
        name: 'Rehan Ahmad',
        role: 'Junior English Language Instructor',
        designation: 'Junior English Language Instructor',
        category: 'english',
        categoryLabel: 'English Language',
        bio: 'English instructor bio',
        specialties: 'Conversation',
        image: '/images/teachers/rehan-ahmad.jpeg',
        imagePublicId: '',
        fallbackImage: '/images/classrooms/class.jpeg',
        displayOrder: 8,
        isActive: true,
      },
    ],
    attendanceTeachers: [
      {
        _id: attId,
        facultyId: 'SPNW-F17',
        fullName: 'Rehan Ahmad',
        designation: 'Junior English Language Instructor',
        photoUrl: '/images/teachers/rehan-ahmad.jpeg',
        photoPublicId: '',
        pinHash: '$2b$12$saltedhashvalueprotected',
        pinDigest: 'hmac_digest_protected_123',
        pinUpdatedAt: new Date('2026-01-01T00:00:00Z'),
        isActive: true,
        isArchived: false,
        archivedAt: null,
        linkedPublicTeacherId: teacherId,
      },
    ],
    attendanceRecords: [
      {
        _id: new mongoose.Types.ObjectId(),
        teacherId: attId,
        attendanceDate: '2026-05-10',
        status: 'present',
        checkInAt: new Date('2026-05-10T10:15:00Z'),
      },
    ],
    leaveRequests: [
      {
        _id: new mongoose.Types.ObjectId(),
        teacherId: attId,
        startDate: '2026-05-20',
        endDate: '2026-05-21',
        status: 'approved',
      },
    ],
    correctionRequests: [
      {
        _id: new mongoose.Types.ObjectId(),
        teacherId: attId,
        attendanceDate: '2026-05-05',
        status: 'approved',
      },
    ],
    auditLogs: [],
  };

  const attachMongooseDocHelpers = (storeArr, doc) => ({
    ...doc,
    async save() {
      const idx = storeArr.findIndex((x) => String(x._id) === String(this._id));
      const clean = { ...this };
      delete clean.save;
      delete clean.toObject;
      delete clean.deleteOne;
      if (idx >= 0) storeArr[idx] = clean;
      return this;
    },
    async deleteOne() {
      const idx = storeArr.findIndex((x) => String(x._id) === String(this._id));
      if (idx >= 0) storeArr.splice(idx, 1);
      return { deletedCount: 1 };
    },
    toObject() {
      const clean = { ...this };
      delete clean.save;
      delete clean.toObject;
      delete clean.deleteOne;
      return clean;
    },
  });

  const admin = { _id: adminId, name: 'SPNW Super Admin', role: 'super_admin' };
  return { state, teacherId, attId, admin, attachMongooseDocHelpers };
};

test('Stage 2C (1-8 & 15): Metadata sync updates name, photo, designation cleanly; protects _id, facultyId, PINs & history; logs audit', async (t) => {
  const { state, teacherId, attId, admin, attachMongooseDocHelpers } = makeIsolatedStore();

  const beforeAttSnapshot = {
    _id: String(state.attendanceTeachers[0]._id),
    facultyId: state.attendanceTeachers[0].facultyId,
    pinHash: state.attendanceTeachers[0].pinHash,
    pinDigest: state.attendanceTeachers[0].pinDigest,
    recordCount: state.attendanceRecords.length,
    leaveCount: state.leaveRequests.length,
    correctionCount: state.correctionRequests.length,
    recordId: String(state.attendanceRecords[0]._id),
    leaveId: String(state.leaveRequests[0]._id),
    correctionId: String(state.correctionRequests[0]._id),
  };

  t.mock.method(Teacher, 'findById', async (id) => {
    const found = state.teachers.find((x) => String(x._id) === String(id));
    return found ? attachMongooseDocHelpers(state.teachers, found) : null;
  });

  t.mock.method(AttendanceTeacher, 'find', (filter = {}) => ({
    lean: async () => {
      if (filter.linkedPublicTeacherId) {
        return state.attendanceTeachers
          .filter((a) => String(a.linkedPublicTeacherId) === String(filter.linkedPublicTeacherId))
          .map((a) => ({ ...a }));
      }
      return state.attendanceTeachers.map((a) => ({ ...a }));
    },
  }));

  t.mock.method(AttendanceTeacher, 'findOneAndUpdate', (filter, update) => ({
    lean: async () => {
      const idx = state.attendanceTeachers.findIndex(
        (a) =>
          String(a._id) === String(filter._id) &&
          String(a.linkedPublicTeacherId) === String(filter.linkedPublicTeacherId)
      );
      if (idx === -1) return null;
      // Only metadata in $set must apply
      state.attendanceTeachers[idx] = {
        ...state.attendanceTeachers[idx],
        ...(update.$set || {}),
      };
      return { ...state.attendanceTeachers[idx] };
    },
  }));

  t.mock.method(AttendanceAuditLog, 'create', async (doc) => {
    const entry = { _id: new mongoose.Types.ObjectId(), createdAt: new Date(), ...doc };
    state.auditLogs.push(entry);
    return entry;
  });

  const result = await teacherService.updateTeacher(
    teacherId.toString(),
    {
      name: 'Rehan Ahmadzai',
      designation: 'Senior English Language Instructor',
      image: '/uploads/rehan-updated.jpeg',
    },
    null,
    admin,
    '127.0.0.1'
  );

  // 1-3. Linked metadata updated
  assert.equal(result.attendanceSync.status, 'linked');
  assert.equal(result.attendanceSync.updatedCount, 1);
  assert.equal(state.attendanceTeachers[0].fullName, 'Rehan Ahmadzai');
  assert.equal(state.attendanceTeachers[0].designation, 'Senior English Language Instructor');
  assert.equal(state.attendanceTeachers[0].photoUrl, '/uploads/rehan-updated.jpeg');

  // 4-8. Protected fields & historical records strictly unchanged
  assert.equal(String(state.attendanceTeachers[0]._id), beforeAttSnapshot._id);
  assert.equal(state.attendanceTeachers[0].facultyId, beforeAttSnapshot.facultyId);
  assert.equal(state.attendanceTeachers[0].pinHash, beforeAttSnapshot.pinHash);
  assert.equal(state.attendanceTeachers[0].pinDigest, beforeAttSnapshot.pinDigest);
  assert.equal(state.attendanceRecords.length, beforeAttSnapshot.recordCount);
  assert.equal(String(state.attendanceRecords[0]._id), beforeAttSnapshot.recordId);
  assert.equal(state.leaveRequests.length, beforeAttSnapshot.leaveCount);
  assert.equal(String(state.leaveRequests[0]._id), beforeAttSnapshot.leaveId);
  assert.equal(state.correctionRequests.length, beforeAttSnapshot.correctionCount);
  assert.equal(String(state.correctionRequests[0]._id), beforeAttSnapshot.correctionId);

  // 15. Audit log recorded accurately
  assert.equal(state.auditLogs.length, 1);
  assert.equal(state.auditLogs[0].actionType, 'TEACHER_METADATA_SYNCED');
  assert.equal(String(state.auditLogs[0].actorAdminId), String(admin._id));
  assert.equal(state.auditLogs[0].beforeState.fullName, 'Rehan Ahmad');
  assert.equal(state.auditLogs[0].afterState.fullName, 'Rehan Ahmadzai');
  assert.equal(state.auditLogs[0].afterState.photoUrl, '/uploads/rehan-updated.jpeg');
});

test('Stage 2C (9-11): Deactivation, deletion & new teacher creation protect attendance identities and counts', async (t) => {
  const { state, teacherId, attId, admin, attachMongooseDocHelpers } = makeIsolatedStore();

  t.mock.method(Teacher, 'findById', async (id) => {
    const found = state.teachers.find((x) => String(x._id) === String(id));
    return found ? attachMongooseDocHelpers(state.teachers, found) : null;
  });
  t.mock.method(Teacher, 'create', async (doc) => {
    const created = { _id: new mongoose.Types.ObjectId(), ...doc };
    state.teachers.push(created);
    return attachMongooseDocHelpers(state.teachers, created);
  });
  t.mock.method(AttendanceTeacher, 'find', (filter = {}) => ({
    lean: async () => {
      if (filter.linkedPublicTeacherId) {
        return state.attendanceTeachers
          .filter((a) => String(a.linkedPublicTeacherId) === String(filter.linkedPublicTeacherId))
          .map((a) => ({ ...a }));
      }
      return state.attendanceTeachers.map((a) => ({ ...a }));
    },
  }));
  t.mock.method(AttendanceTeacher, 'create', async () => {
    throw new Error('AttendanceTeacher.create MUST NOT be called silently on public teacher creation');
  });

  // 11. New public teacher creation does NOT silently create an attendance account
  const createdPub = await teacherService.createTeacher(
    {
      name: 'New Public Lecturer',
      role: 'Lecturer',
      facultyGroup: 'male',
      bio: 'Joined department',
    },
    null
  );
  assert.equal(state.teachers.length, 2);
  assert.equal(state.attendanceTeachers.length, 1);
  assert.equal(createdPub.name, 'New Public Lecturer');

  // 9. Public teacher deactivation preserves AttendanceTeacher active status & flags needs_review
  const deactRes = await teacherService.updateTeacher(
    teacherId.toString(),
    { isActive: false },
    null,
    admin,
    '127.0.0.1'
  );
  assert.equal(deactRes.teacher.isActive, false);
  assert.equal(deactRes.attendanceSync.status, 'needs_review');
  assert.equal(deactRes.attendanceSync.reason, 'public_teacher_deactivated');
  assert.equal(state.attendanceTeachers[0].isActive, true);
  assert.equal(state.attendanceTeachers[0].isArchived, false);

  // 10. Public teacher deletion deletes ONLY public Teacher, preserves AttendanceTeacher & history
  const delRes = await teacherService.deleteTeacher(teacherId.toString());
  assert.equal(delRes.attendanceSync.status, 'needs_review');
  assert.equal(delRes.attendanceSync.reason, 'public_teacher_deleted');
  assert.equal(state.teachers.some((x) => String(x._id) === String(teacherId)), false);
  assert.equal(state.attendanceTeachers.length, 1);
  assert.equal(String(state.attendanceTeachers[0]._id), String(attId));
  assert.equal(state.attendanceRecords.length, 1);
});

test('Stage 2C (12 & 14): Duplicate/missing links flagged without guessing; sync errors leave zero partial changes', async (t) => {
  const { state, teacherId, admin, attachMongooseDocHelpers } = makeIsolatedStore();

  t.mock.method(Teacher, 'findById', async (id) => {
    const found = state.teachers.find((x) => String(x._id) === String(id));
    return found ? attachMongooseDocHelpers(state.teachers, found) : null;
  });
  t.mock.method(Teacher, 'exists', async () => true);
  t.mock.method(AttendanceTeacher, 'exists', async (q) =>
    state.attendanceTeachers.some((a) => String(a.linkedPublicTeacherId) === String(q.linkedPublicTeacherId))
  );

  // Reject creating duplicate AttendanceTeacher link
  await assert.rejects(
    () =>
      attendanceTeacherService.createAttendanceTeacher(
        { fullName: 'Dup', designation: 'Instr', linkedPublicTeacherId: teacherId.toString() },
        null,
        admin
      ),
    (err) => err.statusCode === 409
  );

  // Ambiguous duplicate link on update skips automatic sync safely
  state.attendanceTeachers.push({
    _id: new mongoose.Types.ObjectId(),
    facultyId: 'SPNW-F99',
    fullName: 'Duplicate Link',
    designation: 'Instructor',
    photoUrl: '',
    pinHash: 'hash2',
    pinDigest: 'dig2',
    isActive: true,
    isArchived: false,
    linkedPublicTeacherId: teacherId,
  });

  t.mock.method(AttendanceTeacher, 'find', () => ({
    lean: async () => state.attendanceTeachers.map((a) => ({ ...a })),
  }));

  const dupUpdate = await teacherService.updateTeacher(
    teacherId.toString(),
    { name: 'Edited Name' },
    null,
    admin
  );
  assert.equal(dupUpdate.attendanceSync.status, 'needs_review');
  assert.equal(dupUpdate.attendanceSync.reason, 'duplicate_links');
  assert.equal(dupUpdate.attendanceSync.updatedCount, 0);
  assert.equal(state.attendanceTeachers[0].fullName, 'Rehan Ahmad');
  assert.equal(state.attendanceTeachers[1].fullName, 'Duplicate Link');

  // Remove duplicate & simulate DB sync failure
  state.attendanceTeachers.pop();
  t.mock.method(AttendanceTeacher, 'findOneAndUpdate', () => ({
    lean: async () => {
      throw new Error('Simulated Atlas write timeout');
    },
  }));
  t.mock.method(AttendanceAuditLog, 'create', async (doc) => {
    state.auditLogs.push(doc);
    return doc;
  });

  const failUpdate = await teacherService.updateTeacher(
    teacherId.toString(),
    { name: 'Edited Again' },
    null,
    admin
  );
  assert.equal(failUpdate.attendanceSync.status, 'sync_failed');
  assert.equal(failUpdate.attendanceSync.updatedCount, 0);
  // Original AttendanceTeacher unchanged and no misleading sync audit written
  assert.equal(state.attendanceTeachers[0].fullName, 'Rehan Ahmad');
  assert.equal(state.attendanceTeachers[0].facultyId, 'SPNW-F17');
  assert.equal(state.attendanceTeachers[0].pinDigest, 'hmac_digest_protected_123');
  assert.equal(state.auditLogs.length, 0);
});

test('Stage 2C (13): Authorization enforces 401/403 on teacher updates and enforces admin-only link visibility', async (t) => {
  // Missing JWT -> protect rejects with 401
  const reqNoAuth = { headers: {}, cookies: {} };
  const err401 = await new Promise((resolve) => {
    protect(reqNoAuth, {}, resolve);
  });
  assert.equal(err401.statusCode, 401);

  // Non-admin role -> authorizeRoles rejects with 403
  let err403 = null;
  authorizeRoles('super_admin', 'admin')({ admin: { role: 'viewer' } }, {}, (err) => {
    err403 = err;
  });
  assert.equal(err403.statusCode, 403);

  // Authorized admin role -> authorizeRoles passes cleanly
  let authorizedErr = 'not-called';
  authorizeRoles('super_admin', 'admin')({ admin: { role: 'admin' } }, {}, (err) => {
    authorizedErr = err ?? null;
  });
  assert.equal(authorizedErr, null);

  // Unauthenticated GET /api/teachers?includeInactive=true omits inactive teachers & attendanceLink/diagnostics
  const { state, admin } = makeIsolatedStore();
  state.teachers.push({
    _id: new mongoose.Types.ObjectId(),
    facultyGroup: 'male',
    name: 'Hidden Inactive Teacher',
    role: 'Instructor',
    bio: 'Hidden',
    isActive: false,
  });

  t.mock.method(Teacher, 'find', (filter = {}, projection) => {
    const rows = state.teachers
      .filter((x) => (filter.isActive !== undefined ? x.isActive === filter.isActive : true))
      .map((x) => (projection ? { _id: x._id } : { ...x }));
    return {
      sort() {
        return {
          lean: async () => rows,
        };
      },
      lean: async () => rows,
    };
  });
  t.mock.method(AttendanceTeacher, 'find', () => ({
    lean: async () => state.attendanceTeachers.map((a) => ({ ...a })),
  }));

  const runGetTeachers = async (reqObj) => {
    let statusCode = 0;
    let jsonPayload = null;
    await new Promise((resolve, reject) => {
      const mockRes = {
        status(code) {
          statusCode = code;
          return this;
        },
        json(payload) {
          jsonPayload = payload;
          resolve();
          return this;
        },
      };
      teacherController.getTeachers(reqObj, mockRes, (err) => {
        if (err) reject(err);
      });
    });
    return { statusCode, jsonPayload };
  };

  const publicReq = { headers: {}, cookies: {}, query: { includeInactive: 'true' } };
  await optionalProtect(publicReq, {}, () => {});

  const publicResult = await runGetTeachers(publicReq);
  assert.equal(publicResult.statusCode, 200);
  assert.equal(publicResult.jsonPayload.success, true);
  assert.equal(publicResult.jsonPayload.data.length, 1);
  assert.equal(publicResult.jsonPayload.data[0].name, 'Rehan Ahmad');
  assert.equal(publicResult.jsonPayload.data[0].attendanceLink, undefined);
  assert.equal(publicResult.jsonPayload.meta.attendanceDiagnostics, undefined);

  // Authorized Admin GET /api/teachers?includeInactive=true returns all records + safe attendanceLink/diagnostics without secrets
  const adminReq = { admin, headers: {}, cookies: {}, query: { includeInactive: 'true' } };
  const adminResult = await runGetTeachers(adminReq);
  assert.equal(adminResult.statusCode, 200);
  assert.equal(adminResult.jsonPayload.success, true);
  assert.equal(adminResult.jsonPayload.data.length, 2);
  assert.equal(adminResult.jsonPayload.data[0].attendanceLink.status, 'linked');
  assert.equal(adminResult.jsonPayload.data[0].attendanceLink.profiles[0].facultyId, 'SPNW-F17');
  assert.equal(adminResult.jsonPayload.data[0].attendanceLink.profiles[0].pinHash, undefined);
  assert.equal(adminResult.jsonPayload.data[0].attendanceLink.profiles[0].pinDigest, undefined);
  assert.equal(adminResult.jsonPayload.data[1].attendanceLink.status, 'unlinked');
  assert.equal(adminResult.jsonPayload.meta.attendanceDiagnostics.orphanedCount, 0);
  assert.equal(adminResult.jsonPayload.meta.attendanceDiagnostics.duplicateCount, 0);
});

test('Wilayat Wali profile responses use the managing-director portrait', async (t) => {
  const legacyWilayat = {
    _id: new mongoose.Types.ObjectId(),
    name: 'Wilayat Wali',
    role: 'Senior English Language Instructor',
    designation: 'Senior English Language Instructor',
    image: '/images/teachers/wilayat-wali.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    isActive: true,
  };
  const otherTeacher = {
    _id: new mongoose.Types.ObjectId(),
    name: 'Other Teacher',
    image: '/images/teachers/other-teacher.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    isActive: true,
  };

  t.mock.method(Teacher, 'find', () => ({
    sort() {
      return this;
    },
    lean: async () => [legacyWilayat, otherTeacher],
  }));
  t.mock.method(Teacher, 'findById', () => ({
    lean: async () => legacyWilayat,
  }));
  t.mock.method(AttendanceTeacher, 'find', () => ({
    lean: async () => [],
  }));

  const portrait = '/images/managingDirectors/wilayat-wali.jpeg';
  const publicProfiles = await teacherService.listTeachers({}, false, false);
  assert.equal(publicProfiles[0].image, portrait);
  assert.equal(publicProfiles[0].fallbackImage, portrait);
  assert.equal(publicProfiles[0].designation, 'Institute Supervisor');
  assert.equal(publicProfiles[1].image, otherTeacher.image);

  const adminProfiles = await teacherService.listTeachers({}, true, true);
  assert.equal(adminProfiles[0].image, portrait);
  assert.equal(adminProfiles[0].fallbackImage, portrait);
  assert.equal(adminProfiles[0].designation, 'Institute Supervisor');

  const profile = await teacherService.getTeacherById(
    legacyWilayat._id.toString(),
    true
  );
  assert.equal(profile.image, portrait);
  assert.equal(profile.fallbackImage, portrait);
  assert.equal(profile.designation, 'Institute Supervisor');
});
