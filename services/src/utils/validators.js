const { ApiError } = require('./response');

const isEmail = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// min 8 chars, at least one letter and one number
const assertStrongPassword = (pw) => {
  if (typeof pw !== 'string' || pw.length < 8 || !/[A-Za-z]/.test(pw) || !/\d/.test(pw)) {
    throw new ApiError(400, 'Password must be at least 8 characters and include a letter and a number');
  }
};

const requireFields = (body, fields) => {
  const missing = fields.filter((f) => body[f] === undefined || body[f] === null || String(body[f]).trim() === '');
  if (missing.length) throw new ApiError(400, `Missing required fields: ${missing.join(', ')}`);
};

module.exports = { isEmail, assertStrongPassword, requireFields };
