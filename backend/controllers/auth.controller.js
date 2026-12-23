const env = require('../config/env');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { getCookieOptions, getClearCookieOptions } = require('../utils/token');
const authService = require('../services/auth.service');

const login = asyncHandler(async (req, res) => {
  const { admin, token } = await authService.loginAdmin(req.body);

  res.cookie(env.cookieName, token, getCookieOptions());

  return ApiResponse.send(res, 200, 'Login successful', {
    admin,
    token,
  });
});

const logout = asyncHandler(async (req, res) => {
  res.clearCookie(env.cookieName, getClearCookieOptions());

  return ApiResponse.send(res, 200, 'Logged out successfully');
});

const getMe = asyncHandler(async (req, res) => {
  return ApiResponse.send(res, 200, 'Authenticated admin profile', {
    admin: req.admin.toSafeObject(),
  });
});

const register = asyncHandler(async (req, res) => {
  const admin = await authService.registerAdmin(req.body, req.admin || null);
  return ApiResponse.send(res, 201, 'Admin account created successfully', {
    admin,
  });
});

const changePassword = asyncHandler(async (req, res) => {
  const { admin, token } = await authService.changeAdminPassword(req.admin._id, req.body);

  res.cookie(env.cookieName, token, getCookieOptions());

  return ApiResponse.send(res, 200, 'Password updated successfully', {
    admin,
    token,
  });
});

module.exports = {
  login,
  logout,
  getMe,
  register,
  changePassword,
};
