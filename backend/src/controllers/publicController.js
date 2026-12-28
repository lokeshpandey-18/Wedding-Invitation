const { db } = require('../config/db');

// Helper to get the single dedicated wedding invitation
async function findDedicatedWedding(slug = null) {
  if (slug) {
    const bySlug = await db.invitations.findBySlug(slug);
    if (bySlug) return bySlug;
  }
  const all = await db.invitations.find({});
  return all.find(i => i.status === 'published') || all[0] || null;
}

// Get the dedicated wedding invitation (single wedding mode)
exports.getPrimaryWedding = async (req, res) => {
  try {
    const invitation = await findDedicatedWedding();
    if (!invitation) {
      return res.status(404).json({
        success: false,
        message: 'विवाह निमंत्रण पत्र अभी उपलब्ध नहीं है।'
      });
    }

    const isPreview = req.query.preview === 'true';
    if (invitation.status !== 'published' && !isPreview) {
      return res.status(403).json({
        success: false,
        message: 'यह शाही विवाह निमंत्रण पत्र अभी तैयार हो रहा है और सार्वजनिक रूप से प्रकाशित नहीं किया गया है।',
        isDraft: true,
        brideName: invitation.bride?.name,
        groomName: invitation.groom?.name
      });
    }

    const blessings = await db.blessings.find({ invitationId: invitation._id || invitation.id });
    const blessingCount = await db.blessings.getLikeCount(invitation._id || invitation.id);

    return res.json({
      success: true,
      invitation,
      blessingCount,
      blessings
    });
  } catch (error) {
    console.error('getPrimaryWedding error:', error);
    return res.status(500).json({ success: false, message: 'Server error retrieving wedding' });
  }
};

// Get published wedding invitation by slug (or fallback to dedicated wedding)
exports.getPublicInvitationBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const invitation = await findDedicatedWedding(slug);

    if (!invitation) {
      return res.status(404).json({
        success: false,
        message: 'विवाह निमंत्रण पत्र नहीं मिला। कृपया लिंक की जाँच करें।'
      });
    }

    const isPreview = req.query.preview === 'true';
    if (invitation.status !== 'published' && !isPreview) {
      return res.status(403).json({
        success: false,
        message: 'यह शाही विवाह निमंत्रण पत्र अभी तैयार हो रहा है और सार्वजनिक रूप से प्रकाशित नहीं किया गया है।',
        isDraft: true,
        brideName: invitation.bride?.name,
        groomName: invitation.groom?.name
      });
    }

    const blessings = await db.blessings.find({ invitationId: invitation._id || invitation.id });
    const blessingCount = await db.blessings.getLikeCount(invitation._id || invitation.id);

    return res.json({
      success: true,
      invitation,
      blessingCount,
      blessings
    });
  } catch (error) {
    console.error('getPublicInvitationBySlug error:', error);
    return res.status(500).json({ success: false, message: 'Server error retrieving invitation' });
  }
};

// Server-rendered Social Meta for WhatsApp / Facebook / Twitter crawlers (supports both / and /invite/:slug)
exports.renderSocialPreview = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const userAgent = req.headers['user-agent'] || '';

    const isCrawler = /whatsapp|facebookexternalhit|twitterbot|telegrambot|linkedinbot|slackbot|discordbot|googlebot/i.test(userAgent);

    if (!isCrawler && req.query.crawler !== '1') {
      return next();
    }

    const invitation = await findDedicatedWedding(slug);
    if (!invitation) {
      return next();
    }

    const bride = invitation.bride?.name || 'Anjani';
    const groom = invitation.groom?.name || 'Amit';
    const coupleTitle = `${groom} and ${bride} Wedding`;
    const weddingDate = invitation.weddingDetails?.date
      ? new Date(invitation.weddingDetails.date).toLocaleDateString('en-IN', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      : 'Auspicious Date';
    const venue = invitation.weddingDetails?.venueName || 'शाही विवाह मंडप';
    const city = invitation.weddingDetails?.city ? `, ${invitation.weddingDetails.city}` : '';

    const description = `|| श्री गणेशाय नमः || विघ्नहर्ता श्री गणेश जी की कृपा से ${weddingDate} को ${venue}${city} में आयोजित पावन विवाह समारोह में आप सपरिवार सादर आमंत्रित हैं।`;
    const image = invitation.couplePhoto || invitation.heroImage || 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80';
    const targetPath = slug ? `/invite/${slug}` : '/';
    const fullUrl = `${req.protocol}://${req.get('host')}${targetPath}`;

    const html = `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <title>${coupleTitle}</title>
  <meta name="description" content="${description}">

  <!-- Open Graph / WhatsApp / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="${fullUrl}">
  <meta property="og:title" content="${coupleTitle}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:site_name" content="Royal Hindu Wedding Invitation">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${coupleTitle}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
</head>
<body style="font-family: serif; background: #681C2D; color: #FFF9EF; text-align: center; padding: 50px 20px;">
  <h1 style="color: #C5A15B; font-size: 28px;">|| श्री गणेशाय नमः ||</h1>
  <h2>${coupleTitle}</h2>
  <p>${description}</p>
  <p><a href="${targetPath}" style="color: #DCC38A; text-decoration: underline;">विवाह निमंत्रण पत्र खोलें</a></p>
</body>
</html>`;
    return res.status(200).send(html);
  } catch (err) {
    console.error('renderSocialPreview error:', err);
    next();
  }
};
