const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { jwtSecret, jwtExpiresIn } = require('../config/env');
const { success, ApiError, asyncHandler } = require('../utils/response');
const { requireFields, assertStrongPassword } = require('../utils/validators');

const SALT_ROUNDS = 12;
// Pre-computed hash so unknown users cost the same time as wrong passwords.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', SALT_ROUNDS);

const signToken = (user) => jwt.sign({ id: user._id, role: user.role }, jwtSecret, { expiresIn: jwtExpiresIn });

// POST /api/auth/login   body: { identifier (email or username), password }
exports.login = asyncHandler(async (req, res) => {
  requireFields(req.body, ['identifier', 'password']);
  const identifier = String(req.body.identifier).trim().toLowerCase();

  const user = await User.findOne({ $or: [{ email: identifier }, { username: identifier }] }).select('+passwordHash');
  const ok = await bcrypt.compare(String(req.body.password), user ? user.passwordHash : DUMMY_HASH);
  if (!user || !ok) throw new ApiError(401, 'Invalid credentials');
  if (!user.isActive) throw new ApiError(403, 'This account is deactivated. Contact your administrator.');

  user.lastLoginAt = new Date();
  await user.save();

  success(res, { token: signToken(user), user: user.toSafeJSON() }, 'Signed in');
});

// GET /api/auth/me
exports.me = asyncHandler(async (req, res) => success(res, { user: req.user.toSafeJSON() }));

// POST /api/auth/forgot-password   body: { identifier }
// No email service is configured, so this flags the account for the administrator,
// who sets a new password from User Management. The response never reveals whether the account exists.
exports.forgotPassword = asyncHandler(async (req, res) => {
  requireFields(req.body, ['identifier']);
  const identifier = String(req.body.identifier).trim().toLowerCase();
  await User.updateOne({ $or: [{ email: identifier }, { username: identifier }] }, { resetRequestedAt: new Date() });
  success(res, {}, 'If the account exists, your administrator has been notified and will set a new password for you.');
});

// POST /api/auth/change-password   body: { currentPassword, newPassword }
exports.changePassword = asyncHandler(async (req, res) => {
  requireFields(req.body, ['currentPassword', 'newPassword']);
  assertStrongPassword(req.body.newPassword);
  const user = await User.findById(req.user._id).select('+passwordHash');
  if (!(await bcrypt.compare(String(req.body.currentPassword), user.passwordHash))) {
    throw new ApiError(400, 'Current password is incorrect');
  }
  user.passwordHash = await bcrypt.hash(req.body.newPassword, SALT_ROUNDS);
  user.passwordChangedAt = new Date(Date.now() - 1000);
  user.resetRequestedAt = undefined;
  await user.save();
  success(res, { token: signToken(user) }, 'Password updated');
});

exports.SALT_ROUNDS = SALT_ROUNDS;
