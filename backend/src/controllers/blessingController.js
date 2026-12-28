const { db } = require('../config/db');

async function getPrimaryInvitation() {
  const all = await db.invitations.find({});
  return all.find(i => i.status === 'published') || all[0] || null;
}

// Public: Get all online blessings for the dedicated wedding
exports.getPublicBlessings = async (req, res) => {
  try {
    const { slug } = req.params;
    const invitation = slug
      ? await db.invitations.findBySlug(slug)
      : await getPrimaryInvitation();

    if (!invitation) {
      return res.json({ success: true, count: 0, blessings: [] });
    }

    const blessings = await db.blessings.find({ invitationId: invitation._id || invitation.id });
    const blessingCount = await db.blessings.getLikeCount(invitation._id || invitation.id);
    return res.json({
      success: true,
      count: blessings.length,
      blessingCount,
      blessings
    });
  } catch (error) {
    console.error('getPublicBlessings error:', error);
    return res.status(500).json({ success: false, message: 'Failed to load blessings' });
  }
};

// Public: Instagram-like 1-tap Online Ashirwaad counter
exports.sendBlessingLike = async (req, res) => {
  try {
    const { slug } = req.params;
    const invitation = slug
      ? await db.invitations.findBySlug(slug)
      : await getPrimaryInvitation();

    if (!invitation) {
      return res.status(404).json({ success: false, message: 'Wedding invitation not found' });
    }

    const blessingCount = await db.blessings.incrementLikeCount(invitation._id || invitation.id);
    return res.json({
      success: true,
      blessingCount,
      message: 'आपका शुभाशीर्वाद प्राप्त हुआ!'
    });
  } catch (error) {
    console.error('sendBlessingLike error:', error);
    return res.status(500).json({ success: false, message: 'Failed to record blessing' });
  }
};

// Public: Submit an online blessing (Ashirwad)
exports.submitBlessing = async (req, res) => {
  try {
    const { slug } = req.params;
    const { guestName, relationOrCity, blessingTag, message } = req.body;

    if (!guestName || !guestName.trim()) {
      return res.status(400).json({ success: false, message: 'कृपया अपना शुभ नाम दर्ज करें' });
    }
    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, message: 'कृपया वर-वधू के लिए अपना आशीर्वाद संदेश लिखें' });
    }

    const invitation = slug
      ? await db.invitations.findBySlug(slug)
      : await getPrimaryInvitation();

    if (!invitation) {
      return res.status(404).json({ success: false, message: 'विवाह निमंत्रण नहीं मिला' });
    }

    const newBlessing = {
      invitationId: invitation._id || invitation.id,
      invitationSlug: invitation.slug,
      guestName: guestName.trim(),
      relationOrCity: relationOrCity ? relationOrCity.trim() : '',
      blessingTag: blessingTag ? blessingTag.trim() : 'सदा सुखी भवः',
      message: message.trim(),
      createdAt: new Date().toISOString()
    };

    const saved = await db.blessings.create(newBlessing);

    return res.status(201).json({
      success: true,
      message: 'हार्दिक धन्यवाद! आपका पावन शुभाशीर्वाद स्नेह-पटल पर अंकित हो गया है।',
      blessing: saved
    });
  } catch (error) {
    console.error('submitBlessing error:', error);
    return res.status(500).json({ success: false, message: 'आशीर्वाद भेजने में त्रुटि हुई। कृपया पुनः प्रयास करें।' });
  }
};

// Admin: Get all online blessings with optional search/filter
exports.getAdminBlessings = async (req, res) => {
  try {
    const { search, tag } = req.query;
    let blessings = await db.blessings.find({});

    if (tag && tag !== 'all') {
      blessings = blessings.filter(b => b.blessingTag === tag);
    }

    if (search) {
      const term = search.toLowerCase();
      blessings = blessings.filter(b =>
        (b.guestName && b.guestName.toLowerCase().includes(term)) ||
        (b.relationOrCity && b.relationOrCity.toLowerCase().includes(term)) ||
        (b.message && b.message.toLowerCase().includes(term))
      );
    }

    return res.json({
      success: true,
      count: blessings.length,
      blessings
    });
  } catch (error) {
    console.error('getAdminBlessings error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch blessings' });
  }
};

// Admin: Delete a blessing
exports.deleteBlessing = async (req, res) => {
  try {
    const { blessingId } = req.params;
    const deleted = await db.blessings.deleteById(blessingId);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Blessing not found' });
    }
    return res.json({ success: true, message: 'Blessing deleted successfully' });
  } catch (error) {
    console.error('deleteBlessing error:', error);
    return res.status(500).json({ success: false, message: 'Failed to delete blessing' });
  }
};

// Admin: Export blessings to CSV
exports.exportBlessingsCSV = async (req, res) => {
  try {
    const blessings = await db.blessings.find({});

    const headers = ['Guest Name', 'Relation / City', 'Blessing Wish', 'Blessing Message', 'Date'];
    const rows = blessings.map(b => [
      `"${(b.guestName || '').replace(/"/g, '""')}"`,
      `"${(b.relationOrCity || '').replace(/"/g, '""')}"`,
      `"${(b.blessingTag || '').replace(/"/g, '""')}"`,
      `"${(b.message || '').replace(/"/g, '""')}"`,
      `"${new Date(b.createdAt).toLocaleString()}"`
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="Online_Blessings_${Date.now()}.csv"`);
    return res.send(csvContent);
  } catch (error) {
    console.error('exportBlessingsCSV error:', error);
    return res.status(500).json({ success: false, message: 'Failed to export CSV' });
  }
};
