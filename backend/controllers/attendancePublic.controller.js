const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const attendancePublicService = require('../services/attendancePublic.service');

const getPublicTeachers = asyncHandler(async (req, res) => {
  const teachers = await attendancePublicService.listActiveTeachers();
  return ApiResponse.send(
    res,
    200,
    'Active attendance teachers retrieved successfully',
    teachers,
    { total: teachers.length }
  );
});

const verifyPin = asyncHandler(async (req, res) => {
  const result = await attendancePublicService.verifyTeacherPin(req.body);
  return ApiResponse.send(
    res,
    200,
    'Teacher PIN verified successfully',
    result
  );
});

const getMyStatus = asyncHandler(async (req, res) => {
  const status = await attendancePublicService.buildTeacherStatusPayload(
    req.attendanceTeacher
  );
  return ApiResponse.send(res, 200, 'Teacher attendance status retrieved', status);
});

const checkIn = asyncHandler(async (req, res) => {
  // Always use authoritative server time; do not accept client timestamps
  const status = await attendancePublicService.markCheckIn(
    req.attendanceTeacher,
    req.body
  );
  return ApiResponse.send(res, 201, 'Arrival recorded successfully', status);
});

const checkOut = asyncHandler(async (req, res) => {
  // Always use authoritative server time; do not accept client timestamps
  const status = await attendancePublicService.markCheckOut(
    req.attendanceTeacher,
    req.body
  );
  return ApiResponse.send(res, 200, 'Departure recorded successfully', status);
});

const createCorrectionRequest = asyncHandler(async (req, res) => {
  const status = await attendancePublicService.submitCorrectionRequest(
    req.attendanceTeacher,
    req.body
  );
  return ApiResponse.send(
    res,
    201,
    'Correction request submitted for Admin approval',
    status
  );
});

const cancelCorrectionRequest = asyncHandler(async (req, res) => {
  const status = await attendancePublicService.cancelCorrectionRequest(
    req.attendanceTeacher,
    req.params.id
  );
  return ApiResponse.send(
    res,
    200,
    'Pending correction request cancelled successfully',
    status
  );
});

const createLeaveRequest = asyncHandler(async (req, res) => {
  const status = await attendancePublicService.submitLeaveRequest(
    req.attendanceTeacher,
    req.body
  );
  return ApiResponse.send(
    res,
    201,
    'Leave request submitted for Admin approval',
    status
  );
});

const cancelLeaveRequest = asyncHandler(async (req, res) => {
  const status = await attendancePublicService.cancelLeaveRequest(
    req.attendanceTeacher,
    req.params.id,
    req.body?.cancellationReason
  );
  return ApiResponse.send(
    res,
    200,
    'Pending leave request cancelled successfully',
    status
  );
});

module.exports = {
  getPublicTeachers,
  verifyPin,
  getMyStatus,
  checkIn,
  checkOut,
  createCorrectionRequest,
  cancelCorrectionRequest,
  createLeaveRequest,
  cancelLeaveRequest,
};
