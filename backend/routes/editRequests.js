const router = require('express').Router();
const ctrl   = require('../controllers/editRequestController');
const { verifyToken, requireRole } = require('../middleware/auth');

router.post('/',                verifyToken, requireRole('faculty'),   ctrl.createRequest);
router.get('/my-requests',      verifyToken, requireRole('faculty'),   ctrl.getMyRequests);
router.get('/',                 verifyToken, requireRole('admin'),     ctrl.getAllRequests);
router.put('/:id/approve',      verifyToken, requireRole('admin'),     ctrl.approveRequest);
router.put('/:id/reject',       verifyToken, requireRole('admin'),     ctrl.rejectRequest);

module.exports = router;
