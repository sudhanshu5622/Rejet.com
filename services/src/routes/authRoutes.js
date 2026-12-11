const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const c = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many attempts. Try again in a few minutes.' },
});

router.post('/login', limiter, c.login);
router.post('/forgot-password', limiter, c.forgotPassword);
router.get('/me', authenticate, c.me);
router.post('/change-password', authenticate, c.changePassword);

module.exports = router;
