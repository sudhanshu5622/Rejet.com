const bcrypt = require('bcrypt');
const User = require('../models/User');
const { ALL_PERMISSIONS } = require('../config/permissions');
const { success, ApiError, asyncHandler } = require('../utils/response');
const { requireFields, isEmail, assertStrongPassword } = require('../utils/validators');
const { SALT_ROUNDS } = require('./authController');

const cleanPermissions = (p) => {
  if (p === undefined) return undefined;
  if (!Array.isArray(p) || p.some((x) => !ALL_PERMISSIONS.includes(x))) throw new ApiError(400, 'Invalid permissions list');
  return [...new Set(p)];
};

// GET /api/users
exports.list = asyncHandler(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  success(res, { users: users.map((u) => u.toSafeJSON()) });
});

// POST /api/users   (admin creates employee accounts; the role is never taken from the client)
exports.create = asyncHandler(async (req, res) => {
  requireFields(req.body, ['name', 'username', 'email', 'password']);
  if (!isEmail(req.body.email)) throw new ApiError(400, 'Enter a valid email address');
  assertStrongPassword(req.body.password);
  const user = await User.create({
    name: req.body.name,
    username: req.body.username,
    email: req.body.email,
    passwordHash: await bcrypt.hash(req.body.password, SALT_ROUNDS),
    role: 'EMPLOYEE',
    permissions: cleanPermissions(req.body.permissions) || [],
  });
  success(res, { user: user.toSafeJSON() }, 'Employee created', 201);
});

// PATCH /api/users/:id   (name, permissions, isActive)
exports.update = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');
  if (user.role === 'ADMIN' && req.body.isActive === false) throw new ApiError(400, 'An administrator cannot be deactivated');
  if (req.body.name !== undefined) user.name = req.body.name;
  if (req.body.isActive !== undefined) user.isActive = !!req.body.isActive;
  const perms = cleanPermissions(req.body.permissions);
  if (perms) user.permissions = perms;
  await user.save();
  success(res, { user: user.toSafeJSON() }, 'User updated');
});

// POST /api/users/:id/reset-password   body: { newPassword }
exports.resetPassword = asyncHandler(async (req, res) => {
  requireFields(req.body, ['newPassword']);
  assertStrongPassword(req.body.newPassword);
  const user = await User.findById(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');
  user.passwordHash = await bcrypt.hash(req.body.newPassword, SALT_ROUNDS);
  user.passwordChangedAt = new Date(Date.now() - 1000);
  user.resetRequestedAt = undefined;
  await user.save();
  success(res, {}, 'Password reset. The user must sign in again.');
});
