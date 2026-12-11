// Creates the first administrator. Usage: set SEED_ADMIN_* in .env, then `npm run seed:admin`
require('dotenv').config();
require('../config/env');
const bcrypt = require('bcrypt');
const connectDB = require('../config/db');
const User = require('../models/User');
const { assertStrongPassword } = require('./validators');

(async () => {
  try {
    await connectDB();
    const { SEED_ADMIN_NAME, SEED_ADMIN_EMAIL, SEED_ADMIN_USERNAME, SEED_ADMIN_PASSWORD } = process.env;
    if (!SEED_ADMIN_EMAIL || !SEED_ADMIN_USERNAME || !SEED_ADMIN_PASSWORD) throw new Error('Set SEED_ADMIN_EMAIL, SEED_ADMIN_USERNAME and SEED_ADMIN_PASSWORD in .env');
    assertStrongPassword(SEED_ADMIN_PASSWORD);
    if (await User.exists({ role: 'ADMIN' })) {
      console.log('An admin already exists. Nothing to do.');
    } else {
      await User.create({
        name: SEED_ADMIN_NAME || 'Administrator',
        email: SEED_ADMIN_EMAIL,
        username: SEED_ADMIN_USERNAME,
        passwordHash: await bcrypt.hash(SEED_ADMIN_PASSWORD, 12),
        role: 'ADMIN',
      });
      console.log(`Admin created. Sign in with "${SEED_ADMIN_USERNAME}". Remove SEED_ADMIN_PASSWORD from .env now.`);
    }
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  } finally {
    process.exit();
  }
})();
