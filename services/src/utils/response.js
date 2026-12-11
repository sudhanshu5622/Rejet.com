// Same { success, message, data } envelope used in the existing admin-service.
const success = (res, data = {}, message = 'Success', code = 200) =>
  res.status(code).json({ success: true, message, data });

const error = (res, message = 'Error', code = 500, details = null) =>
  res.status(code).json({ success: false, message, details });

class ApiError extends Error {
  constructor(status, message, details = null) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

module.exports = { success, error, ApiError, asyncHandler };
