const ApiError = require('../utils/ApiError');
const env = require('../config/env');

const notFoundHandler = (req, res, next) => {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    // Normalize known Mongoose / library errors into ApiError
    if (error.name === 'ValidationError') {
      const details = Object.values(error.errors).map((e) => e.message);
      error = ApiError.badRequest('Validation failed', details);
    } else if (error.name === 'CastError') {
      error = ApiError.badRequest(`Invalid ${error.path}: ${error.value}`);
    } else if (error.code === 11000) {
      const field = Object.keys(error.keyValue || {})[0] || 'field';
      error = ApiError.conflict(`${field} already exists`);
    } else if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      error = ApiError.unauthorized('Invalid or expired token');
    } else {
      error = ApiError.internal(error.message || 'Something went wrong');
    }
  }

  const statusCode = error.statusCode || 500;

  if (statusCode === 500) {
    // eslint-disable-next-line no-console
    console.error('[error]', err);
  }

  res.status(statusCode).json({
    success: false,
    message: error.message,
    details: error.details || undefined,
    stack: env.nodeEnv === 'development' ? err.stack : undefined,
  });
};

module.exports = { notFoundHandler, errorHandler };
