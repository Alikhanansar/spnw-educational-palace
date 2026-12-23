const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const dashboardService = require('../services/dashboard.service');

const getOverview = asyncHandler(async (req, res) => {
  const overview = await dashboardService.getDashboardOverview();
  return ApiResponse.send(
    res,
    200,
    'Admin dashboard overview retrieved successfully',
    overview
  );
});

module.exports = {
  getOverview,
};
