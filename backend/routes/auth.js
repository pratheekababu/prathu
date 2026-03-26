// routes/auth.js
const router = require('express').Router();
const ctrl   = require('../controllers/authController');
const { verifyToken } = require('../middleware/auth');
router.post('/login',   ctrl.login);
router.get('/profile',  verifyToken, ctrl.getProfile);
module.exports = router;
