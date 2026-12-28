const { db } = require('../config/db');

// Guest submits RSVP on public page
exports.submitRSVP = async (req, res) => {
  try {
    const { slug } = req.params;
    const { guestName, phoneNumber, attendeesCount, attendingStatus, message } = req.body;

    if (!guestName || !guestName.trim()) {
      return res.status(400).json({ success: false, message: 'कृपया अपना नाम दर्ज करें' });
    }
    if (!phoneNumber || !phoneNumber.trim()) {
      return res.status(400).json({ success: false, message: 'कृपया अपना मोबाइल नंबर दर्ज करें' });
    }

    const invitation = await db.invitations.findBySlug(slug);
    if (!invitation) {
      return res.status(404).json({ success: false, message: 'विवाह निमंत्रण नहीं मिला' });
    }

    const newRsvp = {
      invitationId: invitation._id || invitation.id,
      invitationSlug: slug,
      guestName: guestName.trim(),
      phoneNumber: phoneNumber.trim(),
      attendeesCount: parseInt(attendeesCount) || 1,
      attendingStatus: attendingStatus || 'yes', // 'yes' | 'no' | 'maybe'
      message: message ? message.trim() : '',
      createdAt: new Date().toISOString()
    };

    const saved = await db.rsvps.create(newRsvp);

    return res.status(201).json({
      success: true,
      message: 'धन्यवाद! आपकी उपस्थिति की सूचना एवं शुभाशीष सादर प्राप्त हुए।',
      rsvp: saved
    });
  } catch (error) {
    console.error('submitRSVP error:', error);
    return res.status(500).json({ success: false, message: 'Failed to record RSVP. Please try again.' });
  }
};

// Admin get RSVPs for an invitation
exports.getInvitationRSVPs = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, search } = req.query;

    let rsvps = await db.rsvps.find({ invitationId: id });

    if (status && status !== 'all') {
      rsvps = rsvps.filter(r => r.attendingStatus === status);
    }

    if (search) {
      const term = search.toLowerCase();
      rsvps = rsvps.filter(r =>
        (r.guestName && r.guestName.toLowerCase().includes(term)) ||
        (r.phoneNumber && r.phoneNumber.includes(term)) ||
        (r.message && r.message.toLowerCase().includes(term))
      );
    }

    const totalConfirmed = rsvps
      .filter(r => r.attendingStatus === 'yes')
      .reduce((sum, r) => sum + (parseInt(r.attendeesCount) || 1), 0);

    return res.json({
      success: true,
      count: rsvps.length,
      totalConfirmedGuests: totalConfirmed,
      rsvps
    });
  } catch (error) {
    console.error('getInvitationRSVPs error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch RSVPs' });
  }
};

// Admin delete an RSVP
exports.deleteRSVP = async (req, res) => {
  try {
    const { rsvpId } = req.params;
    const deleted = await db.rsvps.deleteById(rsvpId);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'RSVP not found' });
    }

    return res.json({ success: true, message: 'RSVP deleted successfully' });
  } catch (error) {
    console.error('deleteRSVP error:', error);
    return res.status(500).json({ success: false, message: 'Failed to delete RSVP' });
  }
};

// Admin Export RSVPs to CSV
exports.exportRSVPsCSV = async (req, res) => {
  try {
    const { id } = req.params;
    const invitation = await db.invitations.findById(id);
    const rsvps = await db.rsvps.find({ invitationId: id });

    const weddingTitle = invitation
      ? `${invitation.groom?.name || 'Groom'}_weds_${invitation.bride?.name || 'Bride'}`
      : 'wedding';

    // Build CSV content
    const headers = ['Guest Name', 'Phone Number', 'Attending Status', 'Attendees Count', 'Personal Message', 'Submission Date'];
    const rows = rsvps.map(r => [
      `"${(r.guestName || '').replace(/"/g, '""')}"`,
      `"${(r.phoneNumber || '').replace(/"/g, '""')}"`,
      `"${(r.attendingStatus || '').toUpperCase()}"`,
      r.attendeesCount || 1,
      `"${(r.message || '').replace(/"/g, '""')}"`,
      `"${new Date(r.createdAt).toLocaleString()}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="RSVP_Report_${weddingTitle}_${Date.now()}.csv"`);
    return res.send(csvContent);
  } catch (error) {
    console.error('exportRSVPsCSV error:', error);
    return res.status(500).json({ success: false, message: 'Failed to generate CSV export' });
  }
};
