const express = require('express');
const {
  getTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
} = require('../controllers/teacher.controller');
const {
  protect,
  optionalProtect,
  authorizeRoles,
} = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { uploadSingleImage } = require('../middleware/upload.middleware');
const {
  createTeacherSchema,
  updateTeacherSchema,
} = require('../validators/teacher.validator');

const router = express.Router();

router.get('/', optionalProtect, getTeachers);
router.get('/:id', optionalProtect, getTeacherById);

router.post(
  '/',
  protect,
  authorizeRoles('super_admin', 'admin'),
  uploadSingleImage('image'),
  validate(createTeacherSchema),
  createTeacher
);

router.put(
  '/:id',
  protect,
  authorizeRoles('super_admin', 'admin'),
  uploadSingleImage('image'),
  validate(updateTeacherSchema),
  updateTeacher
);

router.patch(
  '/:id',
  protect,
  authorizeRoles('super_admin', 'admin'),
  uploadSingleImage('image'),
  validate(updateTeacherSchema),
  updateTeacher
);

router.delete(
  '/:id',
  protect,
  authorizeRoles('super_admin', 'admin'),
  deleteTeacher
);

module.exports = router;
