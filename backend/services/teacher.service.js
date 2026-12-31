const Teacher = require('../models/Teacher.model');
const AttendanceTeacher = require('../models/AttendanceTeacher.model');
const AttendanceAuditLog = require('../models/AttendanceAuditLog.model');
const ApiError = require('../utils/ApiError');
const { uploadImage, deleteImage } = require('./cloudinary.service');

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const withCanonicalWilayatWaliProfile = (teacher) => {
  if (teacher?.name?.trim().toLowerCase() !== 'wilayat wali') {
    return teacher;
  }

  const image = '/images/managingDirectors/wilayat-wali.jpeg';
  return {
    ...teacher,
    image,
    fallbackImage: image,
    designation: 'Institute Supervisor',
  };
};

const SAFE_ATTENDANCE_PROJECTION = {
  facultyId: 1,
  fullName: 1,
  designation: 1,
  photoUrl: 1,
  isActive: 1,
  isArchived: 1,
  linkedPublicTeacherId: 1,
};

const toSafeAttendanceLinkProfile = (att) => ({
  id: att._id.toString(),
  facultyId: att.facultyId,
  fullName: att.fullName,
  isActive: Boolean(att.isActive),
  isArchived: Boolean(att.isArchived),
});

const evaluateAttendanceLinkState = (teacherDoc, matchingAttendance) => {
  const profiles = matchingAttendance.map(toSafeAttendanceLinkProfile);

  if (matchingAttendance.length === 0) {
    return {
      status: 'unlinked',
      reason: null,
      count: 0,
      profiles: [],
    };
  }

  if (matchingAttendance.length > 1) {
    return {
      status: 'needs_review',
      reason: 'duplicate_links',
      count: matchingAttendance.length,
      profiles,
    };
  }

  const att = matchingAttendance[0];
  const expectedDesignation = (teacherDoc.designation || teacherDoc.role || '').trim();
  const expectedName = (teacherDoc.name || '').trim();
  const expectedPhoto = (teacherDoc.image || '').trim();

  if (teacherDoc.isActive === false && att.isActive && !att.isArchived) {
    return {
      status: 'needs_review',
      reason: 'public_teacher_deactivated',
      count: 1,
      profiles,
    };
  }

  if (att.isArchived) {
    return {
      status: 'needs_review',
      reason: 'attendance_archived',
      count: 1,
      profiles,
    };
  }

  if (
    expectedName !== (att.fullName || '').trim() ||
    expectedDesignation !== (att.designation || '').trim() ||
    expectedPhoto !== (att.photoUrl || '').trim()
  ) {
    return {
      status: 'needs_review',
      reason: 'metadata_mismatch',
      count: 1,
      profiles,
    };
  }

  return {
    status: 'linked',
    reason: null,
    count: 1,
    profiles,
  };
};

const getAdminAttendanceLinkDiagnostics = async () => {
  const [allTeacherIds, linkedAttDocs] = await Promise.all([
    Teacher.find({}, { _id: 1 }).lean(),
    AttendanceTeacher.find(
      { linkedPublicTeacherId: { $ne: null } },
      SAFE_ATTENDANCE_PROJECTION
    ).lean(),
  ]);

  const validTeacherSet = new Set(allTeacherIds.map((t) => t._id.toString()));
  const byPublicId = new Map();
  const orphanedProfiles = [];

  for (const att of linkedAttDocs) {
    const pubId = att.linkedPublicTeacherId.toString();
    if (!validTeacherSet.has(pubId)) {
      orphanedProfiles.push(toSafeAttendanceLinkProfile(att));
      continue;
    }
    if (!byPublicId.has(pubId)) {
      byPublicId.set(pubId, []);
    }
    byPublicId.get(pubId).push(att);
  }

  const duplicateLinks = [];
  for (const [pubId, list] of byPublicId.entries()) {
    if (list.length > 1) {
      duplicateLinks.push({
        publicTeacherId: pubId,
        profiles: list.map(toSafeAttendanceLinkProfile),
      });
    }
  }

  return {
    orphanedCount: orphanedProfiles.length,
    orphanedProfiles,
    duplicateCount: duplicateLinks.length,
    duplicateLinks,
  };
};

const listTeachers = async (query = {}, includeInactive = false, isAdmin = false) => {
  const filter = {};
  if (!includeInactive) {
    filter.isActive = true;
  } else if (query.isActive === 'true' || query.isActive === 'false') {
    filter.isActive = query.isActive === 'true';
  }

  if (query.facultyGroup && ['director', 'male', 'female'].includes(query.facultyGroup)) {
    filter.facultyGroup = query.facultyGroup;
  }

  if (query.category && ['english', 'computer', 'special'].includes(query.category)) {
    filter.category = query.category;
  }

  if (query.search && query.search.trim()) {
    const regex = new RegExp(escapeRegex(query.search.trim()), 'i');
    filter.$or = [
      { name: regex },
      { role: regex },
      { designation: regex },
      { department: regex },
      { qualification: regex },
      { specialties: regex },
    ];
  }

  const teachers = await Teacher.find(filter)
    .sort({ facultyGroup: 1, displayOrder: 1, createdAt: 1 })
    .lean();

  if (!isAdmin) {
    return teachers.map(withCanonicalWilayatWaliProfile);
  }

  const linkedAttendance = await AttendanceTeacher.find(
    { linkedPublicTeacherId: { $ne: null } },
    SAFE_ATTENDANCE_PROJECTION
  ).lean();

  const attByTeacherId = new Map();
  for (const att of linkedAttendance) {
    const key = att.linkedPublicTeacherId.toString();
    if (!attByTeacherId.has(key)) {
      attByTeacherId.set(key, []);
    }
    attByTeacherId.get(key).push(att);
  }

  return teachers.map((t) => ({
    ...withCanonicalWilayatWaliProfile(t),
    attendanceLink: evaluateAttendanceLinkState(
      t,
      attByTeacherId.get(t._id.toString()) || []
    ),
  }));
};

const getTeacherById = async (id, isAdmin = false) => {
  const teacher = await Teacher.findById(id).lean();
  if (!teacher || (!isAdmin && !teacher.isActive)) {
    throw new ApiError(404, 'Teacher profile not found.');
  }
  return withCanonicalWilayatWaliProfile(teacher);
};

const createTeacher = async (payload, file) => {
  const data = { ...payload };

  if (file) {
    const uploaded = await uploadImage(file, 'teachers');
    data.image = uploaded.url;
    data.imagePublicId = uploaded.publicId;
  } else if (!data.image) {
    delete data.image;
  }

  if (!data.designation) {
    data.designation = data.role;
  }

  if (!data.gender) {
    data.gender = data.facultyGroup === 'female' ? 'female' : 'male';
  }

  // Never silently create AttendanceTeacher profiles when adding a public teacher
  const teacher = await Teacher.create(data);
  return teacher.toObject();
};

/**
 * Safely synchronizes ONLY public metadata (fullName, designation, photoUrl)
 * onto an existing linked AttendanceTeacher matched strictly by linkedPublicTeacherId.
 * Never mutates _id, facultyId, pinHash, pinDigest, isActive, isArchived,
 * or any attendance/leave/correction/audit history.
 */
const syncLinkedAttendanceMetadata = async (
  updatedTeacher,
  admin = null,
  ipAddress = ''
) => {
  const matchingAttendance = await AttendanceTeacher.find(
    { linkedPublicTeacherId: updatedTeacher._id },
    SAFE_ATTENDANCE_PROJECTION
  ).lean();

  if (matchingAttendance.length === 0) {
    return {
      status: 'unlinked',
      reason: null,
      updatedCount: 0,
      profiles: [],
      message: `${updatedTeacher.name} was updated. No linked attendance profile exists.`,
    };
  }

  if (matchingAttendance.length > 1) {
    return {
      status: 'needs_review',
      reason: 'duplicate_links',
      updatedCount: 0,
      profiles: matchingAttendance.map(toSafeAttendanceLinkProfile),
      message: `${updatedTeacher.name} has ${matchingAttendance.length} attendance profiles with the same link. Automatic sync skipped for manual review.`,
    };
  }

  const att = matchingAttendance[0];
  const nextFullName = String(updatedTeacher.name || '').trim();
  const nextDesignation = String(
    updatedTeacher.designation || updatedTeacher.role || att.designation || ''
  ).trim();
  const nextPhotoUrl = String(updatedTeacher.image || '').trim();

  if (nextFullName.length < 2 || nextDesignation.length < 2) {
    return {
      status: 'sync_failed',
      reason: 'invalid_metadata',
      updatedCount: 0,
      profiles: [toSafeAttendanceLinkProfile(att)],
      message:
        'Public teacher updated, but linked attendance metadata sync was skipped due to invalid name or designation.',
    };
  }

  const hasChanges =
    att.fullName !== nextFullName ||
    att.designation !== nextDesignation ||
    (att.photoUrl || '') !== nextPhotoUrl;

  let updatedCount = 0;

  if (hasChanges) {
    const beforeState = {
      fullName: att.fullName,
      designation: att.designation,
      photoUrl: att.photoUrl || '',
    };
    const afterState = {
      fullName: nextFullName,
      designation: nextDesignation,
      photoUrl: nextPhotoUrl,
    };

    try {
      const updatedAtt = await AttendanceTeacher.findOneAndUpdate(
        {
          _id: att._id,
          linkedPublicTeacherId: updatedTeacher._id,
        },
        {
          $set: {
            fullName: nextFullName,
            designation: nextDesignation,
            photoUrl: nextPhotoUrl,
          },
        },
        {
          returnDocument: 'after',
          runValidators: true,
          projection: SAFE_ATTENDANCE_PROJECTION,
        }
      ).lean();

      if (!updatedAtt) {
        return {
          status: 'sync_failed',
          reason: 'linked_profile_not_found',
          updatedCount: 0,
          profiles: [toSafeAttendanceLinkProfile(att)],
          message:
            'Public teacher saved, but the linked attendance profile could not be verified. Existing attendance identity remains unchanged.',
        };
      }

      updatedCount = 1;

      await AttendanceAuditLog.create({
        actorAdminId: admin?._id || null,
        actorType: admin?._id ? 'admin' : 'system',
        actorName: admin?.name || 'Admin',
        actionType: 'TEACHER_METADATA_SYNCED',
        targetType: 'teacher',
        targetId: att._id.toString(),
        teacherId: att._id,
        teacherName: updatedAtt.fullName,
        beforeState,
        afterState,
        note: `Synchronized metadata from public teacher (${updatedAtt.facultyId}) while preserving PIN, Faculty ID, and attendance history.`,
        ipAddress,
      });

      Object.assign(att, updatedAtt);
    } catch (err) {
      console.error(
        `[TeacherSync] Metadata sync failed for AttendanceTeacher ${att.facultyId}:`,
        err.message
      );
      return {
        status: 'sync_failed',
        reason: 'attendance_sync_error',
        updatedCount: 0,
        profiles: [toSafeAttendanceLinkProfile(att)],
        message:
          'Public teacher saved, but linked attendance metadata sync failed. Existing attendance identity and history remain intact.',
      };
    }
  }

  if (updatedTeacher.isActive === false && att.isActive && !att.isArchived) {
    return {
      status: 'needs_review',
      reason: 'public_teacher_deactivated',
      updatedCount,
      profiles: [toSafeAttendanceLinkProfile(att)],
      message: `${updatedTeacher.name} is now unpublished on the public website. Linked attendance profile (${att.facultyId}) was intentionally preserved for Admin review.`,
    };
  }

  if (att.isArchived) {
    return {
      status: 'needs_review',
      reason: 'attendance_archived',
      updatedCount,
      profiles: [toSafeAttendanceLinkProfile(att)],
      message: `${updatedTeacher.name} updated. Linked attendance profile (${att.facultyId}) is archived and remains preserved.`,
    };
  }

  return {
    status: 'linked',
    reason: null,
    updatedCount,
    profiles: [toSafeAttendanceLinkProfile(att)],
    message:
      updatedCount > 0
        ? `Updated ${updatedTeacher.name} and synced metadata to linked attendance profile (${att.facultyId}).`
        : `Updated ${updatedTeacher.name}. Linked attendance profile (${att.facultyId}) is up to date.`,
  };
};

const updateTeacher = async (id, payload, file, admin = null, ipAddress = '') => {
  const teacher = await Teacher.findById(id);
  if (!teacher) {
    throw new ApiError(404, 'Teacher profile not found.');
  }

  const updates = { ...payload };

  if (file) {
    const uploaded = await uploadImage(file, 'teachers');
    if (teacher.imagePublicId || (teacher.image && teacher.image.startsWith('/uploads/'))) {
      await deleteImage(teacher.imagePublicId, teacher.image);
    }
    updates.image = uploaded.url;
    updates.imagePublicId = uploaded.publicId;
  } else if (updates.image === '') {
    updates.image = teacher.fallbackImage || '/images/classrooms/class.jpeg';
  }

  if (updates.designation === '') {
    updates.designation = updates.role || teacher.role;
  }

  if (updates.facultyGroup && !updates.gender) {
    updates.gender = updates.facultyGroup === 'female' ? 'female' : 'male';
  }

  Object.assign(teacher, updates);
  await teacher.save();

  const savedTeacher = teacher.toObject();
  const attendanceSync = await syncLinkedAttendanceMetadata(
    savedTeacher,
    admin,
    ipAddress
  );

  return {
    teacher: savedTeacher,
    attendanceSync,
  };
};

const deleteTeacher = async (id) => {
  const teacher = await Teacher.findById(id);
  if (!teacher) {
    throw new ApiError(404, 'Teacher profile not found.');
  }

  // Never delete, deactivate, or archive linked AttendanceTeacher profiles or history
  const linkedAttendance = await AttendanceTeacher.find(
    { linkedPublicTeacherId: teacher._id },
    SAFE_ATTENDANCE_PROJECTION
  ).lean();

  if (teacher.imagePublicId || (teacher.image && teacher.image.startsWith('/uploads/'))) {
    await deleteImage(teacher.imagePublicId, teacher.image);
  }

  const deletedName = teacher.name;
  await teacher.deleteOne();

  const attendanceSync =
    linkedAttendance.length > 0
      ? {
          status: 'needs_review',
          reason: 'public_teacher_deleted',
          updatedCount: 0,
          profiles: linkedAttendance.map(toSafeAttendanceLinkProfile),
          message: `Deleted public profile "${deletedName}". Linked attendance profile(s) (${linkedAttendance
            .map((a) => a.facultyId)
            .join(', ')}) and attendance history were preserved and marked for review.`,
        }
      : {
          status: 'unlinked',
          reason: null,
          updatedCount: 0,
          profiles: [],
          message: `Deleted public profile "${deletedName}".`,
        };

  return { id, attendanceSync };
};

module.exports = {
  listTeachers,
  getAdminAttendanceLinkDiagnostics,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
  syncLinkedAttendanceMetadata,
  evaluateAttendanceLinkState,
};
