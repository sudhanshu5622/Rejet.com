const router = require('express').Router();
const c = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');

// Every route here is ADMIN only, enforced on the server.
router.use(authenticate, authorize('ADMIN'));
router.get('/', c.list);
router.post('/', c.create);
router.patch('/:id', c.update);
router.post('/:id/reset-password', c.resetPassword);

module.exports = router;
