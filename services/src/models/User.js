const mongoose = require('mongoose');
const { ALL_PERMISSIONS } = require('../config/permissions');

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    username: { type: String, required: true, unique: true, lowercase: true, trim: true, minlength: 3, maxlength: 30, match: /^[a-z0-9._-]+$/ },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ['ADMIN', 'EMPLOYEE'], default: 'EMPLOYEE', index: true },
    permissions: { type: [{ type: String, enum: ALL_PERMISSIONS }], default: [] },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
    passwordChangedAt: { type: Date },
    resetRequestedAt: { type: Date }, // set by "Forgot password"; admin sees it and resets manually
  },
  { timestamps: true }
);

UserSchema.methods.toSafeJSON = function () {
  return {
    id: this._id,
    name: this.name,
    username: this.username,
    email: this.email,
    role: this.role,
    permissions: this.role === 'ADMIN' ? ALL_PERMISSIONS : this.permissions,
    isActive: this.isActive,
    lastLoginAt: this.lastLoginAt,
    resetRequestedAt: this.resetRequestedAt,
    createdAt: this.createdAt,
  };
};

module.exports = mongoose.model('User', UserSchema);
