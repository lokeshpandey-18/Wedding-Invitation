const express = require('express');
const router = express.Router();
const blessingController = require('../controllers/blessingController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.get('/', blessingController.getAdminBlessings);
router.get('/export', blessingController.exportBlessingsCSV);
router.delete('/:blessingId', blessingController.deleteBlessing);

module.exports = router;
