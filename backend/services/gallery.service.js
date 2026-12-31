const fs = require('fs');
const path = require('path');
const GalleryItem = require('../models/GalleryItem.model');
const ApiError = require('../utils/ApiError');
const { uploadImage, deleteImage } = require('./cloudinary.service');

const safeUnlink = (filePath) => {
  if (filePath && fs.existsSync(filePath)) {
    fs.unlink(filePath, () => {});
  }
};

const formatFilenameTitle = (originalName = '') => {
  const base = path
    .basename(originalName, path.extname(originalName))
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!base) return 'SPNW Campus Photo';
  return base.replace(/\b\w/g, (ch) => ch.toUpperCase()).slice(0, 140);
};

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const listGalleryItems = async (query = {}, includeInactive = false) => {
  const filter = {};
  if (!includeInactive) {
    filter.isActive = true;
  } else if (query.isActive === 'true' || query.isActive === 'false') {
    filter.isActive = query.isActive === 'true';
  }

  if (query.category && query.category !== 'all') {
    filter.$or = [
      { category: query.category },
      { categories: query.category },
    ];
  }

  if (query.featured === 'true') {
    filter.isFeatured = true;
  }

  if (query.search && query.search.trim()) {
    const regex = new RegExp(escapeRegex(query.search.trim()), 'i');
    filter.$and = [
      ...(filter.$and || []),
      {
        $or: [
          { title: regex },
          { caption: regex },
          { description: regex },
          { location: regex },
        ],
      },
    ];
  }

  const limit = query.limit ? Math.min(Number(query.limit) || 50, 100) : 0;

  let dbQuery = GalleryItem.find(filter).sort({ displayOrder: 1, createdAt: -1 });
  if (limit > 0) {
    dbQuery = dbQuery.limit(limit);
  }

  return dbQuery.lean();
};

const getGalleryItemById = async (id, isAdmin = false) => {
  const item = await GalleryItem.findById(id).lean();
  if (!item || (!isAdmin && !item.isActive)) {
    throw new ApiError(404, 'Gallery item not found.');
  }
  return item;
};

const createGalleryItem = async (payload, file) => {
  const data = { ...payload };

  if (file) {
    const uploaded = await uploadImage(file, 'gallery');
    data.image = uploaded.url;
    data.imagePublicId = uploaded.publicId;
  }

  if (!data.image) {
    throw new ApiError(400, 'Please provide a gallery image file or image URL.');
  }

  const item = await GalleryItem.create(data);
  return item.toObject();
};

const createGalleryItemsBulk = async (payload, files = []) => {
  if (!Array.isArray(files) || files.length === 0) {
    throw new ApiError(400, 'Please select at least one image file to upload.');
  }

  const uploadedResults = [];
  try {
    for (const file of files) {
      const uploaded = await uploadImage(file, 'gallery');
      uploadedResults.push({ file, uploaded });
    }

    const baseOrder = Math.max(0, Number(payload.displayOrder) || 0);
    const categories =
      Array.isArray(payload.categories) && payload.categories.length > 0
        ? payload.categories
        : [payload.category];

    const docsToInsert = uploadedResults.map(({ file, uploaded }, index) => {
      const fileTitle = formatFilenameTitle(file.originalname);
      const baseTitle = payload.title ? payload.title.trim() : '';
      const resolvedTitle = baseTitle
        ? files.length > 1
          ? `${baseTitle} (${index + 1})`
          : baseTitle
        : fileTitle;
      const resolvedCaption = (payload.caption || resolvedTitle || 'SPNW Gallery')
        .trim()
        .slice(0, 80);
      const resolvedDescription =
        (payload.description && payload.description.trim().length >= 5
          ? payload.description.trim()
          : `${resolvedTitle} at SPNW Educational Palace, Hayatabad, Peshawar.`);

      return {
        title: resolvedTitle,
        caption: resolvedCaption,
        category: payload.category,
        categories,
        image: uploaded.url,
        imagePublicId: uploaded.publicId || '',
        description: resolvedDescription,
        location: payload.location || 'SPNW Educational Palace',
        displayOrder: baseOrder + index,
        isFeatured: Boolean(payload.isFeatured),
        isActive: payload.isActive !== false,
      };
    });

    const created = await GalleryItem.insertMany(docsToInsert);
    return created.map((doc) => doc.toObject());
  } catch (error) {
    for (const { uploaded } of uploadedResults) {
      await deleteImage(uploaded?.publicId, uploaded?.url);
    }
    for (const file of files) {
      if (file && file.path) {
        safeUnlink(file.path);
      }
    }
    throw error;
  }
};

const updateGalleryItem = async (id, payload, file) => {
  const item = await GalleryItem.findById(id);
  if (!item) {
    throw new ApiError(404, 'Gallery item not found.');
  }

  const updates = { ...payload };

  if (file) {
    const uploaded = await uploadImage(file, 'gallery');
    if (item.imagePublicId || (item.image && item.image.startsWith('/uploads/'))) {
      await deleteImage(item.imagePublicId, item.image);
    }
    updates.image = uploaded.url;
    updates.imagePublicId = uploaded.publicId;
  } else if (updates.image && updates.image !== item.image) {
    // Switched to an external/static URL; delete previous uploaded asset so it is not orphaned
    if (item.imagePublicId || (item.image && item.image.startsWith('/uploads/'))) {
      await deleteImage(item.imagePublicId, item.image);
    }
    updates.imagePublicId = '';
  } else if (updates.image === '') {
    delete updates.image;
  }

  Object.assign(item, updates);
  await item.save();
  return item.toObject();
};

const deleteGalleryItem = async (id) => {
  const item = await GalleryItem.findById(id);
  if (!item) {
    throw new ApiError(404, 'Gallery item not found.');
  }

  if (item.imagePublicId || (item.image && item.image.startsWith('/uploads/'))) {
    await deleteImage(item.imagePublicId, item.image);
  }

  await item.deleteOne();
  return { id };
};

module.exports = {
  listGalleryItems,
  getGalleryItemById,
  createGalleryItem,
  createGalleryItemsBulk,
  updateGalleryItem,
  deleteGalleryItem,
};
