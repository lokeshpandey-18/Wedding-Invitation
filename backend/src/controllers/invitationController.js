const { db } = require('../config/db');

// Helper to generate a clean URL slug from bride and groom names
function generateSlug(brideName = 'bride', groomName = 'groom') {
  const cleanBride = brideName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  const cleanGroom = groomName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  return `${cleanGroom}-weds-${cleanBride}`;
}

// Ensure unique slug
async function makeUniqueSlug(baseSlug, currentId = null) {
  let slug = baseSlug;
  let counter = 1;
  while (true) {
    const existing = await db.invitations.findBySlug(slug);
    if (!existing || (currentId && (existing._id === currentId || existing.id === currentId))) {
      return slug;
    }
    slug = `${baseSlug}-${counter}`;
    counter++;
  }
}

// Get all invitations for Admin overview with statistics
exports.getAllInvitations = async (req, res) => {
  try {
    const invitations = await db.invitations.find({});
    const allRsvps = await db.rsvps.find({});

    // Attach RSVP counts & stats to each invitation
    const list = invitations.map(inv => {
      const id = inv._id || inv.id;
      const relatedRsvps = allRsvps.filter(r => r.invitationId === id);
      const confirmedCount = relatedRsvps
        .filter(r => r.attendingStatus === 'yes')
        .reduce((sum, r) => sum + (parseInt(r.attendeesCount) || 1), 0);

      return {
        _id: id,
        slug: inv.slug,
        status: inv.status || 'draft',
        brideName: inv.bride?.name || 'Bride',
        groomName: inv.groom?.name || 'Groom',
        couplePhoto: inv.couplePhoto || inv.heroImage || '',
        weddingDate: inv.weddingDetails?.date || '',
        weddingTime: inv.weddingDetails?.time || '',
        venueName: inv.weddingDetails?.venueName || '',
        city: inv.weddingDetails?.city || '',
        themeId: inv.themeSettings?.themeId || 'royal-maroon',
        rsvpCount: relatedRsvps.length,
        confirmedGuests: confirmedCount,
        createdAt: inv.createdAt,
        updatedAt: inv.updatedAt
      };
    });

    return res.json({
      success: true,
      count: list.length,
      invitations: list
    });
  } catch (error) {
    console.error('getAllInvitations error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch invitations' });
  }
};

// Get Dedicated Single-Wedding Dashboard Summary Statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const invitations = await db.invitations.find({});
    const wedding = invitations.find(i => i.status === 'published') || invitations[0] || null;
    const blessings = await db.blessings.find({});
    const blessingCount = wedding ? await db.blessings.getLikeCount(wedding._id || wedding.id) : 0;

    return res.json({
      success: true,
      wedding,
      stats: {
        totalBlessings: blessingCount,
        totalEvents: wedding?.events?.length || 0,
        totalGallery: wedding?.gallery?.length || 0,
        status: wedding?.status || 'draft',
        recentBlessings: blessings.slice(0, 6)
      }
    });
  } catch (error) {
    console.error('getDashboardStats error:', error);
    return res.status(500).json({ success: false, message: 'Failed to calculate stats' });
  }
};

// Get single invitation by ID for editing
exports.getInvitationById = async (req, res) => {
  try {
    const { id } = req.params;
    const invitation = await db.invitations.findById(id);
    if (!invitation) {
      return res.status(404).json({ success: false, message: 'Wedding invitation not found' });
    }

    const rsvps = await db.rsvps.find({ invitationId: id });

    return res.json({
      success: true,
      invitation,
      rsvps
    });
  } catch (error) {
    console.error('getInvitationById error:', error);
    return res.status(500).json({ success: false, message: 'Server error retrieving invitation' });
  }
};

// Create new wedding invitation
exports.createInvitation = async (req, res) => {
  try {
    const body = req.body || {};

    const brideName = body.bride?.name || 'Priya';
    const groomName = body.groom?.name || 'Rahul';

    // Generate unique slug
    let rawSlug = body.slug ? body.slug.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-') : generateSlug(brideName, groomName);
    const finalSlug = await makeUniqueSlug(rawSlug);

    const newInvitation = {
      slug: finalSlug,
      status: body.status || 'draft',
      bride: {
        name: body.bride?.name || '',
        nickname: body.bride?.nickname || '',
        photo: body.bride?.photo || '',
        intro: body.bride?.intro || '',
        father: body.bride?.father || '',
        mother: body.bride?.mother || '',
        grandfather: body.bride?.grandfather || '',
        grandmother: body.bride?.grandmother || ''
      },
      groom: {
        name: body.groom?.name || '',
        nickname: body.groom?.nickname || '',
        photo: body.groom?.photo || '',
        intro: body.groom?.intro || '',
        father: body.groom?.father || '',
        mother: body.groom?.mother || '',
        grandfather: body.groom?.grandfather || '',
        grandmother: body.groom?.grandmother || ''
      },
      weddingDetails: {
        date: body.weddingDetails?.date || '',
        time: body.weddingDetails?.time || '',
        muhurat: body.weddingDetails?.muhurat || 'गोधूलि मुहूर्त (सायं ०६:४५ - ०७:३०)',
        pheraTime: body.weddingDetails?.pheraTime || 'रात्रि ११:१५ बजे',
        venueName: body.weddingDetails?.venueName || '',
        venueAddress: body.weddingDetails?.venueAddress || '',
        city: body.weddingDetails?.city || '',
        state: body.weddingDetails?.state || '',
        googleMapsUrl: body.weddingDetails?.googleMapsUrl || '',
        contactNumber: body.weddingDetails?.contactNumber || '',
        whatsappNumber: body.weddingDetails?.whatsappNumber || '',
        invitationMessage: body.weddingDetails?.invitationMessage || 'परमपिता परमेश्वर एवं विघ्नहर्ता श्री गणेश जी की असीम कृपा तथा पूज्यनीय बुजुर्गों के स्नेहाशीष से, हमारे प्रिय सुपुत्र एवं सुपुत्री के पावन विवाह के मंगल अवसर पर आप सपरिवार पधारने हेतु सादर आमंत्रित हैं।',
        familyBlessingMessage: body.weddingDetails?.familyBlessingMessage || 'आपका स्नेहमय आगमन एवं शुभाशीर्वाद हमारे इस पावन उत्सव की शोभा बढ़ाएगा।',
        ganeshVandana: body.weddingDetails?.ganeshVandana || 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
        tithi: body.weddingDetails?.tithi || 'मार्गशीर्ष शुक्ल पक्ष द्वितीया',
        nakshatra: body.weddingDetails?.nakshatra || 'रोहिणी नक्षत्र',
        religiousBlessing: body.weddingDetails?.religiousBlessing || 'मंगलम् भगवान विष्णुः, मंगलम् गरुडध्वजः। मंगलम् पुण्डरीकाक्षः, मंगलाय तनो हरिः॥'
      },
      familyDetails: {
        brideFamily: body.familyDetails?.brideFamily || {
          grandfather: '',
          grandmother: '',
          father: '',
          mother: '',
          others: []
        },
        groomFamily: body.familyDetails?.groomFamily || {
          grandfather: '',
          grandmother: '',
          father: '',
          mother: '',
          others: []
        }
      },
      events: body.events && Array.isArray(body.events) ? body.events : [
        {
          id: 'evt_1',
          title: 'Ganesh Puja & Haldi',
          date: body.weddingDetails?.date || '2027-01-27',
          time: '7:00 am Onwards',
          venue: 'Malitola, Gandhi Nagar',
          address: 'Basti, Uttar Pradesh',
          description: 'विघ्नहर्ता श्री गणेश जी का पूजन एवं मंगल हल्दी उत्सव।',
          iconType: 'ganesha',
          order: 1
        },
        {
          id: 'evt_2',
          title: 'Mehndi',
          date: body.weddingDetails?.date || '2027-01-27',
          time: '8:00 P.M Onwards',
          venue: 'Malitola, Gandhi Nagar',
          address: 'Basti, Uttar Pradesh',
          description: 'शगुन की मेंहदी एवं मधुर लोकगीत।',
          iconType: 'kalash',
          order: 2
        },
        {
          id: 'evt_3',
          title: 'Wedding',
          date: body.weddingDetails?.date || '2027-01-28',
          time: 'Thursday • Auspicious Ceremony',
          venue: body.weddingDetails?.venueName || 'Nector Marriage Hall',
          address: body.weddingDetails?.venueAddress || 'Belwa Dari, Basti, Uttar Pradesh',
          description: 'पाणिग्रहण संस्कार, वरमाला एवं सात फेरे।',
          iconType: 'fire',
          order: 3
        }
      ],
      gallery: body.gallery && Array.isArray(body.gallery) ? body.gallery : [],
      heroImage: body.heroImage || 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=80',
      couplePhoto: body.couplePhoto || 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
      themeSettings: {
        themeId: body.themeSettings?.themeId || 'royal-maroon',
        language: body.themeSettings?.language || 'hi',
        primaryColor: body.themeSettings?.primaryColor || '#681C2D',
        secondaryColor: body.themeSettings?.secondaryColor || '#C5A15B',
        accentColor: body.themeSettings?.accentColor || '#FFF9EF',
        fontHeading: body.themeSettings?.fontHeading || 'Cinzel',
        fontBody: body.themeSettings?.fontBody || 'Poppins',
        fontDecorative: body.themeSettings?.fontDecorative || 'Great Vibes',
        enableOpeningScreen: body.themeSettings?.enableOpeningScreen !== false,
        enableBackgroundMusic: body.themeSettings?.enableBackgroundMusic !== false,
        enablePetalAnimation: body.themeSettings?.enablePetalAnimation !== false,
        musicUrl: body.themeSettings?.musicUrl || '/audio/wedding-song.mp3',
        openingTitle: body.themeSettings?.openingTitle || 'Wedding Invitation',
        shloka: body.themeSettings?.shloka || 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
        openingSubtitle: body.themeSettings?.openingSubtitle || 'श्री गणेशाय नमः'
      }
    };

    const saved = await db.invitations.create(newInvitation);
    return res.status(201).json({
      success: true,
      message: 'Wedding invitation created successfully',
      invitation: saved
    });
  } catch (error) {
    console.error('createInvitation error:', error);
    return res.status(500).json({ success: false, message: 'Failed to create invitation' });
  }
};

// Update invitation
exports.updateInvitation = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await db.invitations.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Invitation not found' });
    }

    const body = req.body;

    // Check slug uniqueness if changed
    if (body.slug && body.slug !== existing.slug) {
      const sanitizedSlug = body.slug.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-');
      body.slug = await makeUniqueSlug(sanitizedSlug, id);
    }

    const updated = await db.invitations.updateById(id, body);

    return res.json({
      success: true,
      message: 'Invitation updated successfully',
      invitation: updated
    });
  } catch (error) {
    console.error('updateInvitation error:', error);
    return res.status(500).json({ success: false, message: 'Failed to update invitation' });
  }
};

// Toggle publish status
exports.togglePublishStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await db.invitations.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Invitation not found' });
    }

    const newStatus = existing.status === 'published' ? 'draft' : 'published';
    const updated = await db.invitations.updateById(id, { status: newStatus });

    return res.json({
      success: true,
      message: `Invitation is now ${newStatus}`,
      status: newStatus,
      invitation: updated
    });
  } catch (error) {
    console.error('togglePublishStatus error:', error);
    return res.status(500).json({ success: false, message: 'Failed to toggle status' });
  }
};

// Duplicate invitation
exports.duplicateInvitation = async (req, res) => {
  try {
    const { id } = req.params;
    const original = await db.invitations.findById(id);
    if (!original) {
      return res.status(404).json({ success: false, message: 'Original invitation not found' });
    }

    const newSlug = await makeUniqueSlug(`${original.slug}-copy`);

    // Create cloned copy
    const { _id, id: origId, createdAt, updatedAt, ...cloneData } = original;
    const duplicatedDoc = {
      ...cloneData,
      slug: newSlug,
      status: 'draft',
      bride: { ...cloneData.bride, name: `${cloneData.bride?.name || 'Bride'} (Copy)` },
      createdAt: new Date().toISOString()
    };

    const created = await db.invitations.create(duplicatedDoc);

    return res.status(201).json({
      success: true,
      message: 'Invitation duplicated as draft',
      invitation: created
    });
  } catch (error) {
    console.error('duplicateInvitation error:', error);
    return res.status(500).json({ success: false, message: 'Failed to duplicate invitation' });
  }
};

// Delete invitation
exports.deleteInvitation = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await db.invitations.deleteById(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Invitation not found' });
    }

    return res.json({
      success: true,
      message: 'Invitation and all associated RSVPs deleted successfully'
    });
  } catch (error) {
    console.error('deleteInvitation error:', error);
    return res.status(500).json({ success: false, message: 'Failed to delete invitation' });
  }
};
