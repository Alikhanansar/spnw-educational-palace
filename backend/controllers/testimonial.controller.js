const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const testimonialService = require('../services/testimonial.service');

const getTestimonials = asyncHandler(async (req, res) => {
  const isAdmin = Boolean(
    req.admin && ['super_admin', 'admin'].includes(req.admin.role)
  );
  const testimonials = await testimonialService.listTestimonials(req.query, isAdmin);

  return ApiResponse.send(res, 200, 'Testimonials retrieved successfully', testimonials, {
    total: testimonials.length,
  });
});

const getTestimonialById = asyncHandler(async (req, res) => {
  const isAdmin = Boolean(
    req.admin && ['super_admin', 'admin'].includes(req.admin.role)
  );
  const testimonial = await testimonialService.getTestimonialById(
    req.params.id,
    isAdmin
  );
  return ApiResponse.send(res, 200, 'Testimonial retrieved successfully', testimonial);
});

const submitPublicReview = asyncHandler(async (req, res) => {
  const review = await testimonialService.submitPublicReview(req.body);
  return ApiResponse.send(
    res,
    201,
    'Thank you! Your review has been submitted and is pending administrator approval.',
    review
  );
});

const createTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await testimonialService.createTestimonial(
    req.body,
    req.file,
    req.admin?._id
  );
  return ApiResponse.send(res, 201, 'Testimonial created successfully', testimonial);
});

const updateTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await testimonialService.updateTestimonial(
    req.params.id,
    req.body,
    req.file,
    req.admin?._id
  );
  return ApiResponse.send(res, 200, 'Testimonial updated successfully', testimonial);
});

const updateTestimonialStatus = asyncHandler(async (req, res) => {
  const testimonial = await testimonialService.updateTestimonialStatus(
    req.params.id,
    req.body.status,
    req.admin?._id
  );
  return ApiResponse.send(
    res,
    200,
    `Testimonial ${req.body.status} successfully`,
    testimonial
  );
});

const deleteTestimonial = asyncHandler(async (req, res) => {
  const result = await testimonialService.deleteTestimonial(req.params.id);
  return ApiResponse.send(res, 200, 'Testimonial deleted successfully', result);
});

module.exports = {
  getTestimonials,
  getTestimonialById,
  submitPublicReview,
  createTestimonial,
  updateTestimonial,
  updateTestimonialStatus,
  deleteTestimonial,
};
