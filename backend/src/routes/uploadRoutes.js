const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const uploadController = require('../controllers/uploadController');
const { authenticate } = require('../middleware/auth');

// Protected image uploads
router.post('/single', authenticate, upload.single('image'), uploadController.uploadSingleImage);
router.post('/multiple', authenticate, upload.array('images', 12), uploadController.uploadMultipleImages);

module.exports = router;
