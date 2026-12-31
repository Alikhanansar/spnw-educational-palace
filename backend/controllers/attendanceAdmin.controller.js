const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const attendanceTeacherService = require('../services/attendanceTeacher.service');
const attendanceAdminService = require('../services/attendanceAdmin.service');
const attendanceSettingsService = require('../services/attendanceSettings.service');

const getClientIp = (req) => req.ip || req.headers['x-forwarded-for'] || '';

// Teacher Management
const listTeachers = asyncHandler(async (req, res) => {
  const teachers = await attendanceTeacherService.listAttendanceTeachers(req.query);
  return ApiResponse.send(res, 200, 'Attendance teachers retrieved', teachers, {
    total: teachers.length,
  });
});

const createTeacher = asyncHandler(async (req, res) => {
  const result = await attendanceTeacherService.createAttendanceTeacher(
    req.body,
    req.file,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(
    res,
    201,
    `Teacher ${result.teacher.fullName} (${result.teacher.facultyId}) created successfully`,
    result
  );
});

const updateTeacher = asyncHandler(async (req, res) => {
  const teacher = await attendanceTeacherService.updateAttendanceTeacher(
    req.params.id,
    req.body,
    req.file,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(res, 200, 'Teacher profile updated successfully', teacher);
});

const resetPin = asyncHandler(async (req, res) => {
  const result = await attendanceTeacherService.resetTeacherPin(
    req.params.id,
    req.body?.pin,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(
    res,
    200,
    `Attendance PIN reset for ${result.teacher.fullName}`,
    result
  );
});

const toggleActive = asyncHandler(async (req, res) => {
  const teacher = await attendanceTeacherService.toggleTeacherActive(
    req.params.id,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(
    res,
    200,
    `${teacher.fullName} is now ${teacher.isActive ? 'Active' : 'Inactive'}`,
    teacher
  );
});

const deleteTeacher = asyncHandler(async (req, res) => {
  const result = await attendanceTeacherService.deleteOrArchiveTeacher(
    req.params.id,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(res, 200, result.message, result);
});

const importPublicTeachers = asyncHandler(async (req, res) => {
  const imported = await attendanceTeacherService.importFromPublicEnglishTeachers(
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(
    res,
    201,
    `Imported ${imported.length} English faculty profile(s) from public Teachers directory`,
    imported
  );
});

// Dashboard, Daily, Monthly, History
const getOverview = asyncHandler(async (req, res) => {
  const data = await attendanceAdminService.getDashboardOverview(req.query.date);
  return ApiResponse.send(res, 200, 'Attendance dashboard overview retrieved', data);
});

const getDaily = asyncHandler(async (req, res) => {
  const data = await attendanceAdminService.getDailyAttendanceRows(req.query);
  return ApiResponse.send(res, 200, 'Daily attendance retrieved', data);
});

const getMonthly = asyncHandler(async (req, res) => {
  const data = await attendanceAdminService.getMonthlySummary(req.query.month);
  return ApiResponse.send(res, 200, 'Monthly attendance summary retrieved', data);
});

const getTeacherHistory = asyncHandler(async (req, res) => {
  const data = await attendanceAdminService.getTeacherHistory(req.params.id, req.query);
  return ApiResponse.send(res, 200, 'Teacher attendance history retrieved', data);
});

const confirmAbsent = asyncHandler(async (req, res) => {
  const record = await attendanceAdminService.confirmTeacherAbsent(
    req.body,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(res, 200, 'Absence confirmed by Admin', record);
});

const correctAttendance = asyncHandler(async (req, res) => {
  const record = await attendanceAdminService.correctAttendanceRecord(
    req.body,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(
    res,
    200,
    'Attendance record corrected and logged in audit history',
    record
  );
});

const manualGpsException = asyncHandler(async (req, res) => {
  const record = await attendanceAdminService.recordManualGpsException(
    req.body,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(
    res,
    200,
    'Manual GPS exception recorded and audited',
    record
  );
});

// Corrections
const getCorrectionRequests = asyncHandler(async (req, res) => {
  const items = await attendanceAdminService.listCorrectionRequests(req.query);
  return ApiResponse.send(res, 200, 'Correction requests retrieved', items);
});

const reviewCorrectionRequest = asyncHandler(async (req, res) => {
  const updated = await attendanceAdminService.reviewCorrectionRequest(
    req.params.id,
    req.body,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(
    res,
    200,
    `Correction request ${req.body.decision === 'approve' ? 'approved' : 'rejected'}`,
    updated
  );
});

// Leaves
const getLeaveRequests = asyncHandler(async (req, res) => {
  const items = await attendanceAdminService.listLeaveRequests(req.query);
  return ApiResponse.send(res, 200, 'Leave requests retrieved', items);
});

const reviewLeaveRequest = asyncHandler(async (req, res) => {
  const updated = await attendanceAdminService.reviewLeaveRequest(
    req.params.id,
    req.body,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(
    res,
    200,
    `Leave request ${req.body.decision === 'approve' ? 'approved' : 'rejected'}`,
    updated
  );
});

const reviewLeaveCancellation = asyncHandler(async (req, res) => {
  const updated = await attendanceAdminService.reviewLeaveCancellation(
    req.params.id,
    req.body,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(res, 200, 'Leave cancellation decision saved', updated);
});

// Reports, Audit & Settings
const getReports = asyncHandler(async (req, res) => {
  const data = await attendanceAdminService.getReportsData(req.query);
  return ApiResponse.send(res, 200, 'Attendance report retrieved', data);
});

const exportCsv = asyncHandler(async (req, res) => {
  const reportType = attendanceAdminService.normalizeReportType(req.query.type);
  const csv = await attendanceAdminService.exportReportCsv({
    ...req.query,
    type: reportType,
  });
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="spnw-attendance-${reportType}.csv"`
  );
  return res.status(200).send(csv);
});

const getAuditLogs = asyncHandler(async (req, res) => {
  const logs = await attendanceAdminService.listAuditLogs(req.query);
  return ApiResponse.send(res, 200, 'Audit history retrieved', logs);
});

const getSettings = asyncHandler(async (req, res) => {
  const settings = await attendanceSettingsService.getOrInitSettings();
  return ApiResponse.send(res, 200, 'Attendance settings retrieved', settings);
});

const updateSettings = asyncHandler(async (req, res) => {
  const settings = await attendanceSettingsService.updateSettings(
    req.body,
    req.admin,
    getClientIp(req)
  );
  return ApiResponse.send(res, 200, 'Attendance settings updated', settings);
});

module.exports = {
  listTeachers,
  createTeacher,
  updateTeacher,
  resetPin,
  toggleActive,
  deleteTeacher,
  importPublicTeachers,
  getOverview,
  getDaily,
  getMonthly,
  getTeacherHistory,
  confirmAbsent,
  correctAttendance,
  manualGpsException,
  getCorrectionRequests,
  reviewCorrectionRequest,
  getLeaveRequests,
  reviewLeaveRequest,
  reviewLeaveCancellation,
  getReports,
  exportCsv,
  getAuditLogs,
  getSettings,
  updateSettings,
};
