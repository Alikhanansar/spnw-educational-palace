const Admin = require('../models/Admin.model');
const ApiError = require('../utils/ApiError');
const { signAccessToken } = require('../utils/token');

const loginAdmin = async ({ email, password }) => {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const admin = await Admin.findOne({ email: normalizedEmail }).select('+password');

  if (!admin) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  if (!admin.isActive) {
    throw new ApiError(403, 'This admin account has been deactivated.');
  }

  const isPasswordValid = await admin.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const now = new Date();
  await Admin.updateOne({ _id: admin._id }, { $set: { lastLoginAt: now } });
  admin.lastLoginAt = now;

  const token = signAccessToken({
    id: admin._id.toString(),
    email: admin.email,
    role: admin.role,
  });

  return {
    admin: admin.toSafeObject(),
    token,
  };
};

const registerAdmin = async ({ name, email, password, role }, requestingAdmin = null) => {
  if (!requestingAdmin || requestingAdmin.role !== 'super_admin') {
    throw new ApiError(403, 'Only an authenticated super_admin can register admin accounts.');
  }

  const normalizedEmail = String(email || '').trim().toLowerCase();
  const existingEmail = await Admin.findOne({ email: normalizedEmail });
  if (existingEmail) {
    throw new ApiError(409, 'An admin with this email already exists.');
  }

  const admin = await Admin.create({
    name,
    email: normalizedEmail,
    password,
    role: role || 'admin',
  });

  return admin.toSafeObject();
};

const changeAdminPassword = async (adminId, { currentPassword, newPassword }) => {
  const admin = await Admin.findById(adminId).select('+password');
  if (!admin) {
    throw new ApiError(404, 'Admin account not found.');
  }

  const isMatch = await admin.comparePassword(currentPassword);
  if (!isMatch) {
    throw new ApiError(400, 'Current password is incorrect.');
  }

  admin.password = newPassword;
  await admin.save();

  const token = signAccessToken({
    id: admin._id.toString(),
    email: admin.email,
    role: admin.role,
  });

  return {
    admin: admin.toSafeObject(),
    token,
  };
};

module.exports = {
  loginAdmin,
  registerAdmin,
  changeAdminPassword,
};
