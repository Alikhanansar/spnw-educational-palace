const Admin = require('../models/Admin.model');
const env = require('../config/env');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { verifyAccessToken } = require('../utils/token');

const extractToken = (req) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const bearer = authHeader.slice(7).trim();
    if (bearer) return bearer;
  }
  if (req.cookies && req.cookies[env.cookieName]) {
    return req.cookies[env.cookieName];
  }
  return null;
};

const protect = asyncHandler(async (req, res, next) => {
  const token = extractToken(req);

  if (!token) {
    throw new ApiError(401, 'Authentication required. Please log in.');
  }

  let decoded;
  try {
    decoded = verifyAccessToken(token);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw new ApiError(401, 'Session expired. Please log in again.');
    }
    throw new ApiError(401, 'Invalid authentication token.');
  }

  const admin = await Admin.findById(decoded.id);
  if (!admin || !admin.isActive) {
    throw new ApiError(401, 'Admin account is no longer active or authorized.');
  }

  if (admin.changedPasswordAfter(decoded.iat)) {
    throw new ApiError(401, 'Password was recently changed. Please log in again.');
  }

  req.admin = admin;
  next();
});

const authorizeRoles = (...allowedRoles) => (req, res, next) => {
  if (!req.admin) {
    return next(new ApiError(401, 'Authentication required.'));
  }

  if (!allowedRoles.includes(req.admin.role)) {
    return next(
      new ApiError(403, 'You do not have permission to perform this action.')
    );
  }

  return next();
};

const optionalProtect = async (req, res, next) => {
  try {
    const token = extractToken(req);
    if (!token) return next();
    const decoded = verifyAccessToken(token);
    const admin = await Admin.findById(decoded.id);
    if (admin && admin.isActive && !admin.changedPasswordAfter(decoded.iat)) {
      req.admin = admin;
    }
  } catch {
    // Ignore invalid/expired token on optional public routes
  }
  return next();
};

module.exports = {
  protect,
  optionalProtect,
  authorizeRoles,
  extractToken,
};
