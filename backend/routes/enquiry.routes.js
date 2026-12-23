const express = require('express');
const {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry,
} = require('../controllers/enquiry.controller');
const { protect, authorizeRoles } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { enquiryRateLimiter } = require('../middleware/rateLimit.middleware');
const {
  createEnquirySchema,
  updateEnquiryStatusSchema,
} = require('../validators/enquiry.validator');

const router = express.Router();

router.post('/', enquiryRateLimiter, validate(createEnquirySchema), createEnquiry);

router.get('/', protect, authorizeRoles('super_admin', 'admin'), getEnquiries);
router.get('/:id', protect, authorizeRoles('super_admin', 'admin'), getEnquiryById);
router.patch(
  '/:id',
  protect,
  authorizeRoles('super_admin', 'admin'),
  validate(updateEnquiryStatusSchema),
  updateEnquiry
);
router.put(
  '/:id',
  protect,
  authorizeRoles('super_admin', 'admin'),
  validate(updateEnquiryStatusSchema),
  updateEnquiry
);
router.delete('/:id', protect, authorizeRoles('super_admin', 'admin'), deleteEnquiry);

module.exports = router;
