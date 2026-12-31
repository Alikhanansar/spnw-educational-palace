const fs = require('fs');
const multer = require('multer');
const env = require('../config/env');
const { sanitizeMongoMessage } = require('../config/db');
const ApiError = require('../utils/ApiError');

const safeUnlink = (filePath) => {
  if (filePath && fs.existsSync(filePath)) {
    fs.unlink(filePath, () => {});
  }
};

const cleanupUploadedTempFiles = (req) => {
  if (!req) return;

  if (req.file && req.file.path) {
    safeUnlink(req.file.path);
  }

  if (Array.isArray(req.files)) {
    for (const file of req.files) {
      if (file && file.path) {
        safeUnlink(file.path);
      }
    }
  } else if (req.files && typeof req.files === 'object') {
    for (const group of Object.values(req.files)) {
      if (Array.isArray(group)) {
        for (const file of group) {
          if (file && file.path) {
            safeUnlink(file.path);
          }
        }
      }
    }
  }
};

const notFoundHandler = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  cleanupUploadedTempFiles(req);

  let statusCode = err.statusCode || err.status || 500;
  let message = sanitizeMongoMessage(err.message || 'Internal server error');
  let errors = err.errors || [];

  if (err instanceof multer.MulterError) {
    statusCode = 400;
    if (err.code === 'LIMIT_FILE_SIZE') {
      message = 'Uploaded image exceeds the 5MB maximum file size limit.';
    } else {
      message = err.message || 'File upload error.';
    }
  } else if (message.startsWith('CORS policy blocked origin:')) {
    statusCode = 403;
  } else if (
    err.name === 'MongoServerSelectionError' ||
    err.name === 'MongooseServerSelectionError' ||
    err.name === 'MongoNetworkError' ||
    /Client must be connected before running operations/i.test(message)
  ) {
    statusCode = 503;
    message = 'Database service is currently unavailable. Please try again shortly.';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    errors = Object.values(err.errors).map((val) => ({
      field: val.path,
      message: val.message,
    }));
    message = errors[0]?.message || 'Database validation error';
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  } else if (err.code === 11000) {
    statusCode = 409;
    const duplicateField = Object.keys(err.keyValue || {})[0] || 'field';
    message = `An entry with this ${duplicateField} already exists.`;
  } else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid authentication token.';
  } else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Authentication token has expired.';
  }

  if (!env.isProduction || statusCode >= 500) {
    console.error(`[Error] ${req.method} ${req.originalUrl} -> ${statusCode}: ${message}`);
    if (err.stack && !env.isProduction && statusCode >= 500) {
      console.error(sanitizeMongoMessage(err.stack));
    }
  }

  const responseMessage =
    statusCode >= 500 && env.isProduction ? 'Internal server error' : message;

  res.status(statusCode).json({
    success: false,
    statusCode,
    message: responseMessage,
    ...(errors.length > 0 ? { errors } : {}),
    ...(env.isProduction ? {} : { stack: sanitizeMongoMessage(err.stack || '') }),
  });
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
