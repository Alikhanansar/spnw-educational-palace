const { isDatabaseConnected } = require('../config/db');
const ApiError = require('../utils/ApiError');

/**
 * Ensures database-dependent routes fail fast with HTTP 503 when MongoDB is disconnected.
 */
const requireDatabase = (req, res, next) => {
  if (!isDatabaseConnected()) {
    return next(
      new ApiError(
        503,
        'Database service is currently unavailable. Please verify MongoDB Atlas connection and try again shortly.'
      )
    );
  }
  return next();
};

module.exports = requireDatabase;
