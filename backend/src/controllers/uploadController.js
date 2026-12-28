const path = require('path');
const fs = require('fs');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');

// Upload single image
exports.uploadSingleImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file uploaded' });
    }

    // Cloudinary upload if configured
    if (isCloudinaryConfigured) {
      try {
        const uploadResult = await cloudinary.uploader.upload(req.file.path, {
          folder: 'royal_hindu_weddings',
          resource_type: 'image'
        });

        // Remove local temporary file
        try { fs.unlinkSync(req.file.path); } catch (e) {}

        return res.json({
          success: true,
          message: 'Image uploaded to Cloudinary successfully',
          url: uploadResult.secure_url,
          public_id: uploadResult.public_id,
          storage: 'cloudinary'
        });
      } catch (cloudErr) {
        console.warn('Cloudinary upload failed, falling back to local storage:', cloudErr.message);
      }
    }

    // Local file fallback
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const localUrl = `/uploads/${req.file.filename}`;

    return res.json({
      success: true,
      message: 'Image uploaded successfully to local storage',
      url: localUrl,
      fullUrl: `${baseUrl}${localUrl}`,
      storage: 'local'
    });
  } catch (error) {
    console.error('uploadSingleImage error:', error);
    return res.status(500).json({ success: false, message: 'Image upload failed' });
  }
};

// Upload multiple images
exports.uploadMultipleImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'No image files uploaded' });
    }

    const uploadedResults = [];
    const baseUrl = `${req.protocol}://${req.get('host')}`;

    for (const file of req.files) {
      if (isCloudinaryConfigured) {
        try {
          const result = await cloudinary.uploader.upload(file.path, {
            folder: 'royal_hindu_weddings',
            resource_type: 'image'
          });
          try { fs.unlinkSync(file.path); } catch (e) {}
          uploadedResults.push({
            url: result.secure_url,
            storage: 'cloudinary'
          });
          continue;
        } catch (e) {
          console.warn('Cloudinary upload error on file:', e.message);
        }
      }

      uploadedResults.push({
        url: `/uploads/${file.filename}`,
        fullUrl: `${baseUrl}/uploads/${file.filename}`,
        storage: 'local'
      });
    }

    return res.json({
      success: true,
      message: `${uploadedResults.length} images uploaded successfully`,
      images: uploadedResults
    });
  } catch (error) {
    console.error('uploadMultipleImages error:', error);
    return res.status(500).json({ success: false, message: 'Multiple images upload failed' });
  }
};
