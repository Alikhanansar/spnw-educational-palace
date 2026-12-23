const express = require('express');
const controller = require('../controllers/attendancePublic.controller');
const validate = require('../middleware/validate.middleware');
const { attendancePinRateLimiter } = require('../middleware/rateLimit.middleware');
const { requireTeacherKioskSession } = require('../middleware/attendanceAuth.middleware');
const {
  verifyPinSchema,
  attendanceActionSchema,
  createCorrectionRequestSchema,
  createLeaveRequestSchema,
  cancelLeaveRequestSchema,
} = require('../validators/attendance.validator');

const router = express.Router();

router.get('/teachers', controller.getPublicTeachers);

router.post(
  '/verify-pin',
  attendancePinRateLimiter,
  validate(verifyPinSchema),
  controller.verifyPin
);

router.get('/my-status', requireTeacherKioskSession, controller.getMyStatus);

// Arrival endpoints (primary + legacy alias)
router.post(
  '/arrival',
  requireTeacherKioskSession,
  validate(attendanceActionSchema),
  controller.checkIn
);
router.post(
  '/check-in',
  requireTeacherKioskSession,
  validate(attendanceActionSchema),
  controller.checkIn
);

// Departure endpoints (primary + legacy alias)
router.post(
  '/departure',
  requireTeacherKioskSession,
  validate(attendanceActionSchema),
  controller.checkOut
);
router.post(
  '/check-out',
  requireTeacherKioskSession,
  validate(attendanceActionSchema),
  controller.checkOut
);

// Teacher forgotten check-out / missed punch correction requests
router.post(
  '/correction-requests',
  requireTeacherKioskSession,
  validate(createCorrectionRequestSchema),
  controller.createCorrectionRequest
);

router.patch(
  '/correction-requests/:id/cancel',
  requireTeacherKioskSession,
  controller.cancelCorrectionRequest
);

// Teacher leave requests (submit, view via /my-status, cancel pending only)
router.post(
  '/leave-requests',
  requireTeacherKioskSession,
  validate(createLeaveRequestSchema),
  controller.createLeaveRequest
);

router.patch(
  '/leave-requests/:id/cancel',
  requireTeacherKioskSession,
  validate(cancelLeaveRequestSchema),
  controller.cancelLeaveRequest
);

module.exports = router;
