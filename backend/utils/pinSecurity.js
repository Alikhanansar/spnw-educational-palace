const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const ApiError = require('./ApiError');

const KIOSK_TOKEN_PURPOSE = 'attendance_kiosk';

const computePinDigest = (pin) =>
  crypto
    .createHmac('sha256', env.attendance.pinPepper)
    .update(String(pin))
    .digest('hex');

const hashPin = async (pin) => {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(String(pin), salt);
};

const verifyPinHash = async (candidatePin, pinHash) =>
  bcrypt.compare(String(candidatePin), pinHash);

const signTeacherKioskToken = (teacher) => {
  if (!env.jwtSecret) {
    throw new ApiError(500, 'Authentication secret is not configured.');
  }
  return jwt.sign(
    {
      id: teacher._id.toString(),
      facultyId: teacher.facultyId,
      purpose: KIOSK_TOKEN_PURPOSE,
    },
    env.jwtSecret,
    { expiresIn: '5m', algorithm: 'HS256' }
  );
};

const verifyTeacherKioskToken = (token) => {
  if (!env.jwtSecret) {
    throw new ApiError(500, 'Authentication secret is not configured.');
  }
  const decoded = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
  if (!decoded || decoded.purpose !== KIOSK_TOKEN_PURPOSE || !decoded.id) {
    throw new ApiError(401, 'Invalid teacher verification session.');
  }
  return decoded;
};

module.exports = {
  KIOSK_TOKEN_PURPOSE,
  computePinDigest,
  hashPin,
  verifyPinHash,
  signTeacherKioskToken,
  verifyTeacherKioskToken,
};
