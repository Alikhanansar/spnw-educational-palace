const fs = require('fs');
const path = require('path');
const env = require('../config/env');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');
const ApiError = require('../utils/ApiError');

const safeUnlink = (filePath) => {
  if (filePath && fs.existsSync(filePath)) {
    fs.unlink(filePath, () => {});
  }
};

const uploadImage = async (file, subfolder = 'general') => {
  if (!file || !file.path) {
    return null;
  }

  if (!isCloudinaryConfigured()) {
    if (env.isProduction) {
      safeUnlink(file.path);
      throw new ApiError(
        503,
        'Cloudinary image storage is not configured on the server.'
      );
    }

    // Local development fallback using backend/uploads/
    return {
      url: `/uploads/${path.basename(file.path)}`,
      publicId: '',
      provider: 'local',
    };
  }

  try {
    const result = await cloudinary.uploader.upload(file.path, {
      folder: `${env.cloudinary.folder}/${subfolder}`,
      resource_type: 'image',
      transformation: [{ quality: 'auto', fetch_format: 'auto' }],
    });

    safeUnlink(file.path);

    if (!result || !result.secure_url) {
      throw new Error('Cloudinary did not return a secure image URL.');
    }

    return {
      url: result.secure_url,
      publicId: result.public_id || '',
      provider: 'cloudinary',
    };
  } catch (error) {
    safeUnlink(file.path);
    throw new ApiError(
      502,
      `Image upload to Cloudinary failed: ${error.message}`
    );
  }
};

const deleteImage = async (publicId, imageUrl = '') => {
  if (publicId && isCloudinaryConfigured()) {
    try {
      const destroyRes = await cloudinary.uploader.destroy(publicId, {
        invalidate: true,
      });
      if (destroyRes && destroyRes.result && !['ok', 'not found'].includes(destroyRes.result)) {
        console.warn(
          `Unexpected Cloudinary destroy response for (${publicId}):`,
          destroyRes.result
        );
      }
    } catch (error) {
      console.error(`Failed to delete Cloudinary asset (${publicId}):`, error.message);
    }
  }

  if (imageUrl && imageUrl.startsWith('/uploads/')) {
    const localPath = path.resolve(
      __dirname,
      '..',
      'uploads',
      path.basename(imageUrl)
    );
    safeUnlink(localPath);
  }
};

const pingCloudinary = async () => {
  if (!isCloudinaryConfigured()) {
    return { configured: false, ok: false };
  }
  try {
    const result = await cloudinary.api.ping();
    return { configured: true, ok: result?.status === 'ok' };
  } catch (error) {
    const msg = error?.error?.message || error?.message || 'Cloudinary ping failed';
    throw new Error(msg);
  }
};

module.exports = {
  uploadImage,
  deleteImage,
  pingCloudinary,
};
