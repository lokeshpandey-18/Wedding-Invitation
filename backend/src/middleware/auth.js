const jwt = require('jsonwebtoken');
const { db } = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'royal_hindu_wedding_secret_key_2026';

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Authentication required. No token provided.' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    const admin = await db.admins.findById(decoded.id);
    if (!admin) {
      return res.status(401).json({ success: false, message: 'Invalid session. Admin not found.' });
    }

    // Attach admin without password
    const { password, ...adminData } = admin;
    req.admin = adminData;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid or expired authentication token.' });
  }
};

module.exports = {
  authenticate,
  JWT_SECRET
};
