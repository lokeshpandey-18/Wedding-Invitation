const express = require('express');
const router = express.Router();
const invitationController = require('../controllers/invitationController');
const rsvpController = require('../controllers/rsvpController');
const { authenticate } = require('../middleware/auth');

// All invitation management routes are protected by admin authentication
router.use(authenticate);

// Overview stats
router.get('/stats/overview', invitationController.getDashboardStats);

// List all invitations
router.get('/', invitationController.getAllInvitations);

// Create new invitation
router.post('/', invitationController.createInvitation);

// Get single invitation details
router.get('/:id', invitationController.getInvitationById);

// Update invitation
router.put('/:id', invitationController.updateInvitation);

// Delete invitation
router.delete('/:id', invitationController.deleteInvitation);

// Duplicate invitation
router.post('/:id/duplicate', invitationController.duplicateInvitation);

// Toggle publish status
router.patch('/:id/status', invitationController.togglePublishStatus);

// Invitation RSVPs
router.get('/:id/rsvps', rsvpController.getInvitationRSVPs);
router.get('/:id/rsvps/export', rsvpController.exportRSVPsCSV);

module.exports = router;
