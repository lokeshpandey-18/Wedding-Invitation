const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const express = require('express');
const compression = require('compression');
const cors = require('cors');
const { connectDB } = require('./config/db');
const seedDatabase = require('./seed/seedData');

// Route imports
const authRoutes = require('./routes/authRoutes');
const invitationRoutes = require('./routes/invitationRoutes');
const rsvpRoutes = require('./routes/rsvpRoutes');
const blessingRoutes = require('./routes/blessingRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const publicRoutes = require('./routes/publicRoutes');
const publicController = require('./controllers/publicController');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable Gzip/Deflate compression for fast loading on low-speed networks
app.use(compression({ threshold: 1024 }));

// Enable Cross-Origin Resource Sharing
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parsers
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Static uploads & audio serving with browser cache headers
app.use('/uploads', express.static(path.join(__dirname, '../uploads'), { maxAge: '7d', etag: true }));
app.use('/audio', express.static(path.join(__dirname, '../audio'), { maxAge: '7d', etag: true }));

// Ensure DB connection is initialized before handling any API/SSR request (important for Vercel serverless cold starts)
let initPromise = null;
function ensureInitialized() {
  if (!initPromise) {
    initPromise = (async () => {
      await connectDB();
      await seedDatabase();
    })().catch((error) => {
      console.error('Database initialization warning:', error);
    });
  }
  return initPromise;
}

app.use(async (req, res, next) => {
  await ensureInitialized();
  next();
});

// Dynamic server-rendered Social Preview for WhatsApp / Web Crawlers on / and /invite/:slug
app.get('/', publicController.renderSocialPreview);
app.get('/invite/:slug', publicController.renderSocialPreview);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/invitations', invitationRoutes);
app.use('/api/rsvps', rsvpRoutes);
app.use('/api/blessings', blessingRoutes);
app.use('/api/uploads', uploadRoutes);
app.use('/api/public', publicRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Royal Hindu Wedding Invitation API'
  });
});

// Serve compiled Frontend (prefer backend/public for Vercel & production, fallback to frontend/dist)
const backendPublic = path.join(__dirname, '../public');
const frontendDist = path.join(__dirname, '../../frontend/dist');
const fs = require('fs');
const staticCacheOpts = {
  maxAge: '7d',
  etag: true,
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (/\.(webp|jpg|jpeg|png|svg|woff2)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'public, max-age=604800');
    }
  }
};

if (fs.existsSync(backendPublic)) {
  app.use(express.static(path.join(__dirname, '../public'), staticCacheOpts));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/') || req.path.startsWith('/audio/')) {
      return next();
    }
    res.sendFile(path.join(__dirname, '../public/index.html'));
  });
  console.log('✓ Serving compiled frontend from:', backendPublic);
} else if (fs.existsSync(frontendDist)) {
  app.use(express.static(path.join(__dirname, '../../frontend/dist'), staticCacheOpts));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/') || req.path.startsWith('/audio/')) {
      return next();
    }
    res.sendFile(path.join(__dirname, '../../frontend/dist/index.html'));
  });
  console.log('✓ Serving compiled frontend from:', frontendDist);
}

// Start local HTTP server when executed directly; export Express app for Vercel serverless
if (require.main === module) {
  ensureInitialized()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`=======================================================`);
        console.log(` Royal Hindu Wedding Invitation Backend Running!`);
        console.log(` Server URL: http://localhost:${PORT}`);
        console.log(` API Health: http://localhost:${PORT}/api/health`);
        console.log(`=======================================================`);
      });
    })
    .catch((error) => {
      console.error('Fatal error starting server:', error);
      process.exit(1);
    });
}

module.exports = app;
