const router = require('express').Router();
const ctrl   = require('../controllers/facultyController');
const { verifyToken, requireRole } = require('../middleware/auth');

router.get('/profile',     verifyToken, requireRole('faculty'),        ctrl.getMyProfile);
router.get('/my-students', verifyToken, requireRole('faculty'),        ctrl.getMyStudents);
router.get('/',            verifyToken, requireRole('admin'),          ctrl.getAllFaculty);
router.put('/:id',         verifyToken, requireRole('admin'),          ctrl.adminUpdateFaculty);

module.exports = router;
