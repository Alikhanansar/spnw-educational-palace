const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const enquiryService = require('../services/enquiry.service');

const createEnquiry = asyncHandler(async (req, res) => {
  const { enquiry, directWhatsAppUrl } = await enquiryService.createEnquiry(req.body);

  return ApiResponse.send(
    res,
    201,
    'Your enquiry has been successfully registered with SPNW Educational Palace.',
    {
      enquiry,
      directWhatsAppUrl,
    }
  );
});

const getEnquiries = asyncHandler(async (req, res) => {
  const { items, meta } = await enquiryService.listEnquiries(req.query);
  return ApiResponse.send(res, 200, 'Enquiries retrieved successfully', items, meta);
});

const getEnquiryById = asyncHandler(async (req, res) => {
  const enquiry = await enquiryService.getEnquiryById(req.params.id);
  return ApiResponse.send(res, 200, 'Enquiry retrieved successfully', enquiry);
});

const updateEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await enquiryService.updateEnquiry(req.params.id, req.body);
  return ApiResponse.send(res, 200, 'Enquiry updated successfully', enquiry);
});

const deleteEnquiry = asyncHandler(async (req, res) => {
  const result = await enquiryService.deleteEnquiry(req.params.id);
  return ApiResponse.send(res, 200, 'Enquiry deleted successfully', result);
});

module.exports = {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry,
};
