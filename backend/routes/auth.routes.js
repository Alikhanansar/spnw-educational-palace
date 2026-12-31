const express = require('express');
const {
  login,
  logout,
  getMe,
  register,
  changePassword,
} = require('../controllers/auth.controller');
const { protect, authorizeRoles } = require('../middleware/auth.middleware');
const requireDatabase = require('../middleware/dbReady.middleware');
const validate = require('../middleware/validate.middleware');
const {
  authRateLimiter,
  changePasswordRateLimiter,
} = require('../middleware/rateLimit.middleware');
const {
  loginSchema,
  registerAdminSchema,
  changePasswordSchema,
} = require('../validators/auth.validator');

const router = express.Router();

router.post('/login', requireDatabase, authRateLimiter, validate(loginSchema), login);
router.post('/logout', logout);
router.get('/me', requireDatabase, protect, getMe);
router.post(
  '/register',
  requireDatabase,
  authRateLimiter,
  protect,
  authorizeRoles('super_admin'),
  validate(registerAdminSchema),
  register
);
router.put(
  '/change-password',
  requireDatabase,
  changePasswordRateLimiter,
  protect,
  validate(changePasswordSchema),
  changePassword
);

module.exports = router;
