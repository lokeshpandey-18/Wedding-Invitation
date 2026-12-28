const express = require('express');
const router = express.Router();
const publicController = require('../controllers/publicController');
const blessingController = require('../controllers/blessingController');

// Dedicated single-wedding endpoints
router.get('/wedding', publicController.getPrimaryWedding);
router.get('/blessings', blessingController.getPublicBlessings);
router.post('/blessings', blessingController.submitBlessing);
router.post('/blessings/like', blessingController.sendBlessingLike);

// Slug alias routes (resolve to the dedicated wedding)
router.get('/invite/:slug', publicController.getPublicInvitationBySlug);
router.get('/invite/:slug/blessings', blessingController.getPublicBlessings);
router.post('/invite/:slug/blessings', blessingController.submitBlessing);
router.post('/invite/:slug/blessings/like', blessingController.sendBlessingLike);

module.exports = router;
