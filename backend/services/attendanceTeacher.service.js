const crypto = require('crypto');
const AttendanceTeacher = require('../models/AttendanceTeacher.model');
const AttendanceRecord = require('../models/AttendanceRecord.model');
const AttendanceCorrectionRequest = require('../models/AttendanceCorrectionRequest.model');
const LeaveRequest = require('../models/LeaveRequest.model');
const AttendanceAuditLog = require('../models/AttendanceAuditLog.model');
const Teacher = require('../models/Teacher.model');
const ApiError = require('../utils/ApiError');
const { computePinDigest, hashPin } = require('../utils/pinSecurity');
const { uploadImage, deleteImage } = require('./cloudinary.service');

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const generateNextFacultyId = async () => {
  const existing = await AttendanceTeacher.find({}, { facultyId: 1 }).lean();
  let maxNumber = 0;
  for (const item of existing) {
    const match = String(item.facultyId || '').match(/^SPNW-F(\d+)$/i);
    if (match) {
      const n = Number(match[1]);
      if (n > maxNumber) maxNumber = n;
    }
  }
  const next = maxNumber + 1;
  return `SPNW-F${String(next).padStart(2, '0')}`;
};

const generateUniquePin = async () => {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const num = crypto.randomInt(1000, 10000);
    const pin = String(num);
    const digest = computePinDigest(pin);
    const exists = await AttendanceTeacher.exists({ pinDigest: digest });
    if (!exists) {
      return { pin, digest };
    }
  }
  throw new ApiError(500, 'Unable to allocate a unique 4-digit PIN. Please try again.');
};

const resolvePinInput = async (requestedPin, excludeTeacherId = null) => {
  if (!requestedPin) {
    return generateUniquePin();
  }
  const digest = computePinDigest(requestedPin);
  const query = { pinDigest: digest };
  if (excludeTeacherId) {
    query._id = { $ne: excludeTeacherId };
  }
  const conflict = await AttendanceTeacher.exists(query);
  if (conflict) {
    throw new ApiError(
      409,
      'This 4-digit PIN is already assigned to another teacher. Please choose or generate a unique PIN.'
    );
  }
  return { pin: requestedPin, digest };
};

const listAttendanceTeachers = async (query = {}) => {
  const filter = {};
  if (query.includeArchived !== 'true') {
    filter.isArchived = false;
  }
  if (query.isActive === 'true' || query.isActive === 'false') {
    filter.isActive = query.isActive === 'true';
  }
  if (query.search && query.search.trim()) {
    const regex = new RegExp(escapeRegex(query.search.trim()), 'i');
    filter.$or = [{ fullName: regex }, { designation: regex }, { facultyId: regex }];
  }

  const [docs, allLinkedRefs] = await Promise.all([
    AttendanceTeacher.find(filter)
      .sort({ isArchived: 1, isActive: -1, facultyId: 1 })
      .exec(),
    AttendanceTeacher.find(
      { linkedPublicTeacherId: { $ne: null } },
      { linkedPublicTeacherId: 1 }
    ).lean(),
  ]);

  const linkedIds = Array.from(
    new Set(
      docs
        .filter((d) => d.linkedPublicTeacherId)
        .map((d) => d.linkedPublicTeacherId.toString())
    )
  );

  const linkCountByPublicId = new Map();
  for (const d of allLinkedRefs) {
    if (!d.linkedPublicTeacherId) continue;
    const k = d.linkedPublicTeacherId.toString();
    linkCountByPublicId.set(k, (linkCountByPublicId.get(k) || 0) + 1);
  }

  const publicTeachers = linkedIds.length
    ? await Teacher.find(
        { _id: { $in: linkedIds } },
        { _id: 1, name: 1, role: 1, designation: 1, image: 1, isActive: 1 }
      ).lean()
    : [];
  const publicById = new Map(publicTeachers.map((p) => [p._id.toString(), p]));

  return docs.map((doc) => {
    const obj = doc.toAdminObject();
    if (!obj.linkedPublicTeacherId) {
      return {
        ...obj,
        publicLinkStatus: 'unlinked',
        publicLinkReason: doc.isArchived ? 'Archived profile' : 'Not linked to public profile',
      };
    }

    const linkCount = linkCountByPublicId.get(obj.linkedPublicTeacherId) || 0;
    const pub = publicById.get(obj.linkedPublicTeacherId);
    if (linkCount > 1) {
      return {
        ...obj,
        publicLinkStatus: 'needs_review',
        publicLinkReason: 'Duplicate link to same public teacher',
      };
    }
    if (!pub) {
      return {
        ...obj,
        publicLinkStatus: 'needs_review',
        publicLinkReason: 'Linked public teacher no longer exists',
      };
    }
    if (pub.isActive === false) {
      return {
        ...obj,
        publicLinkStatus: 'needs_review',
        publicLinkReason: 'Linked public teacher is inactive',
      };
    }
    const pubDesig = (pub.designation || pub.role || '').trim();
    if (
      (pub.name || '').trim() !== (doc.fullName || '').trim() ||
      pubDesig !== (doc.designation || '').trim() ||
      (pub.image || '').trim() !== (doc.photoUrl || '').trim()
    ) {
      return {
        ...obj,
        publicLinkStatus: 'needs_review',
        publicLinkReason: 'Metadata differs from linked public teacher',
      };
    }

    return {
      ...obj,
      publicLinkStatus: 'linked',
      publicLinkReason: null,
    };
  });
};

const createAttendanceTeacher = async (payload, file, admin, ipAddress = '') => {
  if (payload.linkedPublicTeacherId) {
    const publicTeacherExists = await Teacher.exists({
      _id: payload.linkedPublicTeacherId,
    });
    if (!publicTeacherExists) {
      throw new ApiError(404, 'Referenced public teacher profile was not found.');
    }
    const duplicateLink = await AttendanceTeacher.exists({
      linkedPublicTeacherId: payload.linkedPublicTeacherId,
    });
    if (duplicateLink) {
      throw new ApiError(
        409,
        'An attendance profile is already linked to this public teacher.'
      );
    }
  }

  const facultyId = await generateNextFacultyId();
  const { pin, digest } = await resolvePinInput(payload.pin);
  const pinHash = await hashPin(pin);

  let photoUrl = '';
  let photoPublicId = '';
  if (file) {
    const uploaded = await uploadImage(file, 'attendance-teachers');
    photoUrl = uploaded.url;
    photoPublicId = uploaded.publicId || '';
  }

  const teacher = await AttendanceTeacher.create({
    facultyId,
    fullName: payload.fullName,
    designation: payload.designation || 'English Language Instructor',
    photoUrl,
    photoPublicId,
    pinHash,
    pinDigest: digest,
    pinUpdatedAt: new Date(),
    isActive: payload.isActive !== undefined ? payload.isActive : true,
    linkedPublicTeacherId: payload.linkedPublicTeacherId || null,
  });

  await AttendanceAuditLog.create({
    actorAdminId: admin._id,
    actorName: admin.name,
    actionType: 'TEACHER_CREATED',
    targetType: 'teacher',
    targetId: teacher._id.toString(),
    teacherId: teacher._id,
    teacherName: teacher.fullName,
    afterState: {
      facultyId: teacher.facultyId,
      fullName: teacher.fullName,
      designation: teacher.designation,
      isActive: teacher.isActive,
    },
    note: `Created attendance profile (${teacher.facultyId})`,
    ipAddress,
  });

  return {
    teacher: teacher.toAdminObject(),
    assignedPin: pin,
  };
};

const updateAttendanceTeacher = async (id, payload, file, admin, ipAddress = '') => {
  const teacher = await AttendanceTeacher.findById(id);
  if (!teacher || teacher.isArchived) {
    throw new ApiError(404, 'Attendance teacher profile not found.');
  }

  const beforeState = {
    fullName: teacher.fullName,
    designation: teacher.designation,
    isActive: teacher.isActive,
    photoUrl: teacher.photoUrl,
  };

  if (payload.fullName !== undefined) teacher.fullName = payload.fullName;
  if (payload.designation !== undefined) teacher.designation = payload.designation;
  if (payload.isActive !== undefined) teacher.isActive = payload.isActive;

  if (file) {
    const uploaded = await uploadImage(file, 'attendance-teachers');
    if (
      teacher.photoPublicId ||
      (teacher.photoUrl && teacher.photoUrl.startsWith('/uploads/'))
    ) {
      await deleteImage(teacher.photoPublicId, teacher.photoUrl);
    }
    teacher.photoUrl = uploaded.url;
    teacher.photoPublicId = uploaded.publicId || '';
  }

  await teacher.save();

  await AttendanceAuditLog.create({
    actorAdminId: admin._id,
    actorName: admin.name,
    actionType: 'TEACHER_UPDATED',
    targetType: 'teacher',
    targetId: teacher._id.toString(),
    teacherId: teacher._id,
    teacherName: teacher.fullName,
    beforeState,
    afterState: {
      fullName: teacher.fullName,
      designation: teacher.designation,
      isActive: teacher.isActive,
      photoUrl: teacher.photoUrl,
    },
    note: `Updated teacher profile (${teacher.facultyId})`,
    ipAddress,
  });

  return teacher.toAdminObject();
};

const resetTeacherPin = async (id, requestedPin, admin, ipAddress = '') => {
  const teacher = await AttendanceTeacher.findById(id);
  if (!teacher || teacher.isArchived) {
    throw new ApiError(404, 'Attendance teacher profile not found.');
  }

  const { pin, digest } = await resolvePinInput(requestedPin, teacher._id);
  teacher.pinHash = await hashPin(pin);
  teacher.pinDigest = digest;
  teacher.pinUpdatedAt = new Date();
  teacher.failedPinAttempts = 0;
  teacher.pinLockedUntil = null;
  await teacher.save();

  await AttendanceAuditLog.create({
    actorAdminId: admin._id,
    actorName: admin.name,
    actionType: 'TEACHER_PIN_RESET',
    targetType: 'teacher',
    targetId: teacher._id.toString(),
    teacherId: teacher._id,
    teacherName: teacher.fullName,
    note: `4-digit attendance PIN reset by admin (${teacher.facultyId})`,
    ipAddress,
  });

  return {
    teacher: teacher.toAdminObject(),
    assignedPin: pin,
  };
};

const toggleTeacherActive = async (id, admin, ipAddress = '') => {
  const teacher = await AttendanceTeacher.findById(id);
  if (!teacher || teacher.isArchived) {
    throw new ApiError(404, 'Attendance teacher profile not found.');
  }

  const prev = teacher.isActive;
  teacher.isActive = !prev;
  await teacher.save();

  await AttendanceAuditLog.create({
    actorAdminId: admin._id,
    actorName: admin.name,
    actionType: teacher.isActive ? 'TEACHER_ACTIVATED' : 'TEACHER_DEACTIVATED',
    targetType: 'teacher',
    targetId: teacher._id.toString(),
    teacherId: teacher._id,
    teacherName: teacher.fullName,
    beforeState: { isActive: prev },
    afterState: { isActive: teacher.isActive },
    note: `${teacher.isActive ? 'Activated' : 'Deactivated'} teacher (${teacher.facultyId})`,
    ipAddress,
  });

  return teacher.toAdminObject();
};

const deleteOrArchiveTeacher = async (id, admin, ipAddress = '') => {
  const teacher = await AttendanceTeacher.findById(id);
  if (!teacher) {
    throw new ApiError(404, 'Attendance teacher profile not found.');
  }

  const [hasRecords, hasCorrections, hasLeaves] = await Promise.all([
    AttendanceRecord.exists({ teacherId: teacher._id }),
    AttendanceCorrectionRequest.exists({ teacherId: teacher._id }),
    LeaveRequest.exists({ teacherId: teacher._id }),
  ]);

  if (hasRecords || hasCorrections || hasLeaves) {
    teacher.isActive = false;
    teacher.isArchived = true;
    teacher.archivedAt = new Date();
    await teacher.save();

    await AttendanceAuditLog.create({
      actorAdminId: admin._id,
      actorName: admin.name,
      actionType: 'TEACHER_ARCHIVED',
      targetType: 'teacher',
      targetId: teacher._id.toString(),
      teacherId: teacher._id,
      teacherName: teacher.fullName,
      note: `Soft-archived teacher (${teacher.facultyId}) to preserve historical attendance records`,
      ipAddress,
    });

    return {
      mode: 'archived',
      id: teacher._id.toString(),
      message: `${teacher.fullName} has existing attendance history and was archived (removed from active attendance) so historical records remain intact.`,
    };
  }

  if (
    teacher.photoPublicId ||
    (teacher.photoUrl && teacher.photoUrl.startsWith('/uploads/'))
  ) {
    await deleteImage(teacher.photoPublicId, teacher.photoUrl);
  }

  const snapshot = {
    facultyId: teacher.facultyId,
    fullName: teacher.fullName,
    designation: teacher.designation,
  };
  await teacher.deleteOne();

  await AttendanceAuditLog.create({
    actorAdminId: admin._id,
    actorName: admin.name,
    actionType: 'TEACHER_DELETED',
    targetType: 'teacher',
    targetId: id,
    teacherName: snapshot.fullName,
    beforeState: snapshot,
    note: `Permanently deleted duplicate/unused teacher profile (${snapshot.facultyId})`,
    ipAddress,
  });

  return {
    mode: 'deleted',
    id,
    message: `${snapshot.fullName} (${snapshot.facultyId}) was permanently deleted.`,
  };
};

const importFromPublicEnglishTeachers = async (admin, ipAddress = '') => {
  const publicTeachers = await Teacher.find({
    category: 'english',
    isActive: true,
  })
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();

  const existingLinked = await AttendanceTeacher.find(
    { linkedPublicTeacherId: { $ne: null } },
    { linkedPublicTeacherId: 1 }
  ).lean();
  const linkedSet = new Set(
    existingLinked.map((item) => item.linkedPublicTeacherId.toString())
  );

  const imported = [];
  for (const pub of publicTeachers) {
    if (linkedSet.has(pub._id.toString())) continue;
    const result = await createAttendanceTeacher(
      {
        fullName: pub.name,
        designation: pub.designation || pub.role || 'English Language Instructor',
        isActive: true,
        linkedPublicTeacherId: pub._id.toString(),
      },
      null,
      admin,
      ipAddress
    );
    // Preserve public teacher photo URL if present
    if (pub.image) {
      await AttendanceTeacher.updateOne(
        { _id: result.teacher.id },
        { $set: { photoUrl: pub.image } }
      );
      result.teacher.photoUrl = pub.image;
    }
    imported.push(result);
  }

  return imported;
};

module.exports = {
  listAttendanceTeachers,
  createAttendanceTeacher,
  updateAttendanceTeacher,
  resetTeacherPin,
  toggleTeacherActive,
  deleteOrArchiveTeacher,
  importFromPublicEnglishTeachers,
};
