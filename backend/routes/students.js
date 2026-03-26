const router = require('express').Router();
const ctrl   = require('../controllers/studentController');
const { verifyToken, requireRole } = require('../middleware/auth');

router.get('/profile',  verifyToken, requireRole('student'),          ctrl.getMyProfile);
router.get('/',         verifyToken, requireRole('admin','faculty'),   ctrl.getAllStudents);
router.get('/:id',      verifyToken, requireRole('admin','faculty'),   ctrl.getStudentById);
router.put('/:id',      verifyToken, requireRole('admin'),             ctrl.adminUpdateStudent);

module.exports = router;
