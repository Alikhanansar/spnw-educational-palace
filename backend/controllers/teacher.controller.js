const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const teacherService = require('../services/teacher.service');

const getClientIp = (req) => req.ip || req.headers['x-forwarded-for'] || '';

const getTeachers = asyncHandler(async (req, res) => {
  const isAdmin = Boolean(
    req.admin && ['super_admin', 'admin'].includes(req.admin.role)
  );
  const includeInactive = Boolean(isAdmin && req.query.includeInactive === 'true');
  const teachers = await teacherService.listTeachers(req.query, includeInactive, isAdmin);

  const meta = { total: teachers.length };
  if (isAdmin) {
    meta.attendanceDiagnostics = await teacherService.getAdminAttendanceLinkDiagnostics();
  }

  return ApiResponse.send(res, 200, 'Teachers retrieved successfully', teachers, meta);
});

const getTeacherById = asyncHandler(async (req, res) => {
  const isAdmin = Boolean(
    req.admin && ['super_admin', 'admin'].includes(req.admin.role)
  );
  const teacher = await teacherService.getTeacherById(req.params.id, isAdmin);
  return ApiResponse.send(res, 200, 'Teacher profile retrieved successfully', teacher);
});

const createTeacher = asyncHandler(async (req, res) => {
  const teacher = await teacherService.createTeacher(req.body, req.file);
  return ApiResponse.send(
    res,
    201,
    'Teacher profile created successfully',
    teacher,
    {
      attendanceSync: {
        status: 'unlinked',
        reason: null,
        updatedCount: 0,
        createdAttendanceProfile: false,
        profiles: [],
        message: `Created ${teacher.name}. No attendance profile was created automatically; create one explicitly in Attendance > Teachers & PINs if needed.`,
      },
    }
  );
});

const updateTeacher = asyncHandler(async (req, res) => {
  const { teacher, attendanceSync } = await teacherService.updateTeacher(
    req.params.id,
    req.body,
    req.file,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(
    res,
    200,
    'Teacher profile updated successfully',
    teacher,
    { attendanceSync }
  );
});

const deleteTeacher = asyncHandler(async (req, res) => {
  const result = await teacherService.deleteTeacher(req.params.id);
  return ApiResponse.send(
    res,
    200,
    'Teacher profile deleted successfully',
    { id: result.id },
    { attendanceSync: result.attendanceSync }
  );
});

module.exports = {
  getTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
};
