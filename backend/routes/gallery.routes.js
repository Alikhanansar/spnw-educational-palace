const express = require('express');
const {
  getGalleryItems,
  getGalleryItemById,
  createGalleryItem,
  createGalleryItemsBulk,
  updateGalleryItem,
  deleteGalleryItem,
} = require('../controllers/gallery.controller');
const {
  protect,
  optionalProtect,
  authorizeRoles,
} = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const {
  uploadSingleImage,
  uploadMultipleImages,
} = require('../middleware/upload.middleware');
const {
  createGallerySchema,
  updateGallerySchema,
  bulkGallerySchema,
} = require('../validators/gallery.validator');

const router = express.Router();

router.get('/', optionalProtect, getGalleryItems);
router.get('/:id', optionalProtect, getGalleryItemById);

router.post(
  '/bulk',
  protect,
  authorizeRoles('super_admin', 'admin'),
  uploadMultipleImages('images', 10),
  validate(bulkGallerySchema),
  createGalleryItemsBulk
);

router.post(
  '/',
  protect,
  authorizeRoles('super_admin', 'admin'),
  uploadSingleImage('image'),
  validate(createGallerySchema),
  createGalleryItem
);

router.put(
  '/:id',
  protect,
  authorizeRoles('super_admin', 'admin'),
  uploadSingleImage('image'),
  validate(updateGallerySchema),
  updateGalleryItem
);

router.patch(
  '/:id',
  protect,
  authorizeRoles('super_admin', 'admin'),
  uploadSingleImage('image'),
  validate(updateGallerySchema),
  updateGalleryItem
);

router.delete(
  '/:id',
  protect,
  authorizeRoles('super_admin', 'admin'),
  deleteGalleryItem
);

module.exports = router;
