const express = require('express');
const router = express.Router();
const rsvpController = require('../controllers/rsvpController');
const { authenticate } = require('../middleware/auth');

// Delete RSVP by ID (Admin protected)
router.delete('/:rsvpId', authenticate, rsvpController.deleteRSVP);

module.exports = router;
