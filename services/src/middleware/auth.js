const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');
const User = require('../models/User');
const { ApiError, asyncHandler } = require('../utils/response');

// Verifies the JWT and loads the CURRENT user from the database on every request,
// so deactivated users and role/permission changes take effect immediately.
const authenticate = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) throw new ApiError(401, 'Authentication required');

  let decoded;
  try {
    decoded = jwt.verify(token, jwtSecret);
  } catch {
    throw new ApiError(401, 'Session expired or invalid. Please sign in again.');
  }

  const user = await User.findById(decoded.id);
  if (!user || !user.isActive) throw new ApiError(401, 'Account not found or deactivated');
  if (user.passwordChangedAt && decoded.iat * 1000 < user.passwordChangedAt.getTime()) {
    throw new ApiError(401, 'Password was changed. Please sign in again.');
  }
  req.user = user;
  next();
});

// Fails closed: no user, or wrong role => denied.
const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new ApiError(403, 'You do not have access to this resource'));
  }
  next();
};

// Admin always passes; employees need the named permission.
const requirePermission = (...perms) => (req, res, next) => {
  if (!req.user) return next(new ApiError(401, 'Authentication required'));
  if (req.user.role === 'ADMIN') return next();
  if (perms.some((p) => req.user.permissions.includes(p))) return next();
  return next(new ApiError(403, 'You are not authorized to perform this action'));
};

module.exports = { authenticate, authorize, requirePermission };
