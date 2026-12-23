const express = require('express');
const {
  getTestimonials,
  getTestimonialById,
  submitPublicReview,
  createTestimonial,
  updateTestimonial,
  updateTestimonialStatus,
  deleteTestimonial,
} = require('../controllers/testimonial.controller');
const {
  protect,
  optionalProtect,
  authorizeRoles,
} = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { enforceBodySizeLimit } = require('../middleware/validate.middleware');
const { testimonialRateLimiter } = require('../middleware/rateLimit.middleware');
const { uploadSingleImage } = require('../middleware/upload.middleware');
const {
  createTestimonialSchema,
  updateTestimonialSchema,
  submitPublicReviewSchema,
  updateTestimonialStatusSchema,
} = require('../validators/testimonial.validator');

const router = express.Router();

router.get('/', optionalProtect, getTestimonials);

router.post(
  '/submit',
  testimonialRateLimiter,
  enforceBodySizeLimit(16 * 1024),
  validate(submitPublicReviewSchema),
  submitPublicReview
);

router.get('/:id', optionalProtect, getTestimonialById);

router.post(
  '/',
  protect,
  authorizeRoles('super_admin', 'admin'),
  uploadSingleImage('image'),
  validate(createTestimonialSchema),
  createTestimonial
);

router.patch(
  '/:id/status',
  protect,
  authorizeRoles('super_admin', 'admin'),
  validate(updateTestimonialStatusSchema),
  updateTestimonialStatus
);

router.put(
  '/:id',
  protect,
  authorizeRoles('super_admin', 'admin'),
  uploadSingleImage('image'),
  validate(updateTestimonialSchema),
  updateTestimonial
);

router.delete(
  '/:id',
  protect,
  authorizeRoles('super_admin', 'admin'),
  deleteTestimonial
);

module.exports = router;
