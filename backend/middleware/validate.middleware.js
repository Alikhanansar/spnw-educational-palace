const ApiError = require('../utils/ApiError');

const enforceBodySizeLimit = (maxBytes = 16 * 1024) => (req, res, next) => {
  const contentLength = Number(req.headers['content-length']);
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    return next(
      new ApiError(413, 'Request payload exceeds the maximum allowed size.')
    );
  }

  if (req.body && typeof req.body === 'object') {
    const bodyBytes = Buffer.byteLength(JSON.stringify(req.body), 'utf8');
    if (bodyBytes > maxBytes) {
      return next(
        new ApiError(413, 'Request payload exceeds the maximum allowed size.')
      );
    }
  }

  return next();
};

const validate = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source]);

  if (!result.success) {
    const formattedErrors = result.error.issues.map((issue) => ({
      field: issue.path.join('.') || source,
      message: issue.message,
    }));

    return next(
      new ApiError(
        400,
        formattedErrors[0]?.message || 'Validation failed',
        formattedErrors
      )
    );
  }

  req[source] = result.data;
  return next();
};

module.exports = validate;
module.exports.enforceBodySizeLimit = enforceBodySizeLimit;
