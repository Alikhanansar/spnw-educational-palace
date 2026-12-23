const AttendanceTeacher = require('../models/AttendanceTeacher.model');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { verifyTeacherKioskToken } = require('../utils/pinSecurity');

const requireTeacherKioskSession = asyncHandler(async (req, res, next) => {
  const headerToken = req.headers['x-teacher-session'];
  const authHeader = req.headers.authorization;
  const bearer =
    authHeader && authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : null;

  const token =
    (typeof headerToken === 'string' && headerToken.trim()) || bearer || null;

  if (!token) {
    throw new ApiError(
      401,
      'Teacher PIN verification is required. Please verify your 4-digit PIN to continue.'
    );
  }

  let decoded;
  try {
    decoded = verifyTeacherKioskToken(token);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw new ApiError(
        401,
        'Your verification session has expired. Please re-enter your 4-digit PIN.'
      );
    }
    throw new ApiError(401, 'Invalid teacher verification session.');
  }

  const teacher = await AttendanceTeacher.findOne({
    _id: decoded.id,
    isActive: true,
    isArchived: false,
  });

  if (!teacher) {
    throw new ApiError(
      401,
      'This teacher profile is currently inactive or unavailable.'
    );
  }

  req.attendanceTeacher = teacher;
  return next();
});

module.exports = {
  requireTeacherKioskSession,
};
