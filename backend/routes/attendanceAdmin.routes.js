const express = require('express');
const controller = require('../controllers/attendanceAdmin.controller');
const { protect, authorizeRoles } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { uploadSingleImage } = require('../middleware/upload.middleware');
const {
  createAttendanceTeacherSchema,
  updateAttendanceTeacherSchema,
  resetTeacherPinSchema,
  confirmAbsentSchema,
  adminCorrectAttendanceSchema,
  manualGpsExceptionSchema,
  reviewDecisionSchema,
  updateSettingsSchema,
} = require('../validators/attendance.validator');

const router = express.Router();

router.use(protect, authorizeRoles('super_admin', 'admin'));

// Teacher Management
router.get('/teachers', controller.listTeachers);
router.post(
  '/teachers',
  uploadSingleImage('photo'),
  validate(createAttendanceTeacherSchema),
  controller.createTeacher
);
router.post('/teachers/import-public', controller.importPublicTeachers);
router.patch(
  '/teachers/:id',
  uploadSingleImage('photo'),
  validate(updateAttendanceTeacherSchema),
  controller.updateTeacher
);
router.patch(
  '/teachers/:id/reset-pin',
  validate(resetTeacherPinSchema),
  controller.resetPin
);
router.patch('/teachers/:id/toggle-active', controller.toggleActive);
router.delete('/teachers/:id', controller.deleteTeacher);
router.get('/teachers/:id/history', controller.getTeacherHistory);

// Dashboard, Daily & Monthly Views
router.get('/overview', controller.getOverview);
router.get('/daily', controller.getDaily);
router.get('/monthly-summary', controller.getMonthly);
router.post(
  '/confirm-absent',
  validate(confirmAbsentSchema),
  controller.confirmAbsent
);
router.post(
  '/correct',
  validate(adminCorrectAttendanceSchema),
  controller.correctAttendance
);
router.post(
  '/manual-gps-exception',
  validate(manualGpsExceptionSchema),
  controller.manualGpsException
);

// Correction Requests
router.get('/correction-requests', controller.getCorrectionRequests);
router.patch(
  '/correction-requests/:id/review',
  validate(reviewDecisionSchema),
  controller.reviewCorrectionRequest
);

// Leave Management
router.get('/leave-requests', controller.getLeaveRequests);
router.patch(
  '/leave-requests/:id/review',
  validate(reviewDecisionSchema),
  controller.reviewLeaveRequest
);
router.patch(
  '/leave-requests/:id/cancellation-review',
  validate(reviewDecisionSchema),
  controller.reviewLeaveCancellation
);

// Reports, Exports, Audit & Settings
router.get('/reports', controller.getReports);
router.get('/reports/export', controller.exportCsv);
router.get('/audit-logs', controller.getAuditLogs);
router.get('/settings', controller.getSettings);
router.patch('/settings', validate(updateSettingsSchema), controller.updateSettings);

module.exports = router;
