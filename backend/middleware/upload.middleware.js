const fs = require('fs');
const path = require('path');
const multer = require('multer');
const ApiError = require('../utils/ApiError');

const uploadsDir = path.resolve(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const MIME_TO_TYPE = {
  'image/jpeg': 'jpeg',
  'image/jpg': 'jpeg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
};

const TYPE_ALLOWED_EXTENSIONS = {
  jpeg: new Set(['.jpg', '.jpeg']),
  png: new Set(['.png']),
  webp: new Set(['.webp']),
  avif: new Set(['.avif']),
};

const SAFE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

const CANONICAL_EXTENSION = {
  jpeg: '.jpg',
  png: '.png',
  webp: '.webp',
  avif: '.avif',
};

const collectRequestFiles = (req) => {
  if (!req) return [];
  const files = [];
  if (req.file) {
    files.push(req.file);
  }
  if (Array.isArray(req.files)) {
    files.push(...req.files);
  } else if (req.files && typeof req.files === 'object') {
    for (const group of Object.values(req.files)) {
      if (Array.isArray(group)) {
        files.push(...group);
      }
    }
  }
  return files;
};

const safeUnlink = (filePath) => {
  if (filePath && fs.existsSync(filePath)) {
    fs.unlink(filePath, () => {});
  }
};

const cleanupFiles = (files) => {
  for (const file of files) {
    if (file && file.path) {
      safeUnlink(file.path);
    }
  }
};

const detectImageTypeFromHeader = (buffer) => {
  if (!buffer || buffer.length < 12) {
    return null;
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'jpeg';
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'png';
  }

  // WEBP: "RIFF".... "WEBP"
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }

  // AVIF: ISO BMFF ftyp box with major or compatible brand avif / avis
  if (buffer.subarray(4, 8).toString('ascii') === 'ftyp') {
    const boxSize = buffer.readUInt32BE(0);
    const majorBrand = buffer.subarray(8, 12).toString('ascii');
    if (majorBrand === 'avif' || majorBrand === 'avis') {
      return 'avif';
    }
    if (majorBrand === 'mif1' || majorBrand === 'msf1') {
      const scanEnd = Math.min(buffer.length, boxSize >= 16 ? boxSize : buffer.length);
      for (let offset = 16; offset + 4 <= scanEnd; offset += 4) {
        const compatBrand = buffer.subarray(offset, offset + 4).toString('ascii');
        if (compatBrand === 'avif' || compatBrand === 'avis') {
          return 'avif';
        }
      }
    }
  }

  return null;
};

const verifyImageFileContents = async (filePath, expectedType) => {
  const handle = await fs.promises.open(filePath, 'r');
  try {
    const header = Buffer.alloc(64);
    const { bytesRead } = await handle.read(header, 0, header.length, 0);
    const detectedType = detectImageTypeFromHeader(header.subarray(0, bytesRead));
    return detectedType !== null && detectedType === expectedType;
  } finally {
    await handle.close();
  }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const mimeType = String(file.mimetype || '').toLowerCase();
    const expectedType = MIME_TO_TYPE[mimeType];
    const rawExt = path.extname(file.originalname || '').toLowerCase();
    const ext =
      expectedType && TYPE_ALLOWED_EXTENSIONS[expectedType].has(rawExt)
        ? rawExt
        : CANONICAL_EXTENSION[expectedType] || '.jpg';
    const baseName = path
      .basename(file.originalname || 'image', path.extname(file.originalname || ''))
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .slice(0, 40);
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `${baseName || 'image'}-${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const mimeType = String(file.mimetype || '').toLowerCase();
  const expectedType = MIME_TO_TYPE[mimeType];
  if (!expectedType) {
    return cb(
      new ApiError(
        400,
        'Invalid file type. Only JPEG, PNG, WEBP, and AVIF images are allowed.'
      ),
      false
    );
  }

  const ext = path.extname(file.originalname || '').toLowerCase();
  if (!SAFE_EXTENSIONS.has(ext) || !TYPE_ALLOWED_EXTENSIONS[expectedType].has(ext)) {
    return cb(
      new ApiError(
        400,
        'Invalid or mismatched file extension. Only .jpg, .jpeg, .png, .webp, and .avif images are allowed.'
      ),
      false
    );
  }

  return cb(null, true);
};

const verifyUploadedImages = async (req, res, next) => {
  const files = collectRequestFiles(req);
  if (files.length === 0) {
    return next();
  }

  try {
    for (const file of files) {
      const expectedType = MIME_TO_TYPE[String(file.mimetype || '').toLowerCase()];
      const valid =
        Boolean(expectedType) &&
        Boolean(file.path) &&
        (await verifyImageFileContents(file.path, expectedType));

      if (!valid) {
        cleanupFiles(files);
        return next(
          new ApiError(
            400,
            'Uploaded file contents do not match a valid JPEG, PNG, WEBP, or AVIF image.'
          )
        );
      }
    }
    return next();
  } catch {
    cleanupFiles(files);
    return next(new ApiError(400, 'Unable to verify uploaded image file contents.'));
  }
};

const wrapUploadMiddleware = (multerMiddleware) => (req, res, next) => {
  multerMiddleware(req, res, (err) => {
    if (err) {
      cleanupFiles(collectRequestFiles(req));
      return next(err);
    }
    return verifyUploadedImages(req, res, next);
  });
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
});

const uploadSingleImage = (fieldName = 'image') =>
  wrapUploadMiddleware(upload.single(fieldName));
const uploadMultipleImages = (fieldName = 'images', maxCount = 10) =>
  wrapUploadMiddleware(upload.array(fieldName, maxCount));

module.exports = {
  upload,
  uploadSingleImage,
  uploadMultipleImages,
  uploadsDir,
  detectImageTypeFromHeader,
  verifyImageFileContents,
};
