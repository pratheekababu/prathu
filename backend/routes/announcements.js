const router = require('express').Router();
const ctrl   = require('../controllers/announcementController');
const { verifyToken, requireRole } = require('../middleware/auth');

router.get('/',          verifyToken,                                  ctrl.getAll);
router.post('/',         verifyToken, requireRole('faculty','admin'),  ctrl.create);
router.delete('/:id',    verifyToken, requireRole('admin'),            ctrl.remove);
router.get('/:id/pdf',   verifyToken,                                  ctrl.downloadPDF);

module.exports = router;
