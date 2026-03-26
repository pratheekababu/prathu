const router = require('express').Router();
const { getAll } = require('../controllers/editLogController');
const { verifyToken, requireRole } = require('../middleware/auth');

router.get('/', verifyToken, requireRole('admin'), getAll);

module.exports = router;
