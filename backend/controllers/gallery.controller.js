const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const galleryService = require('../services/gallery.service');

const getGalleryItems = asyncHandler(async (req, res) => {
  const isAdmin = Boolean(
    req.admin && ['super_admin', 'admin'].includes(req.admin.role)
  );
  const includeInactive = Boolean(isAdmin && req.query.includeInactive === 'true');
  const items = await galleryService.listGalleryItems(req.query, includeInactive);

  return ApiResponse.send(res, 200, 'Gallery items retrieved successfully', items, {
    total: items.length,
  });
});

const getGalleryItemById = asyncHandler(async (req, res) => {
  const isAdmin = Boolean(
    req.admin && ['super_admin', 'admin'].includes(req.admin.role)
  );
  const item = await galleryService.getGalleryItemById(req.params.id, isAdmin);
  return ApiResponse.send(res, 200, 'Gallery item retrieved successfully', item);
});

const createGalleryItem = asyncHandler(async (req, res) => {
  const item = await galleryService.createGalleryItem(req.body, req.file);
  return ApiResponse.send(res, 201, 'Gallery item created successfully', item);
});

const createGalleryItemsBulk = asyncHandler(async (req, res) => {
  const items = await galleryService.createGalleryItemsBulk(req.body, req.files);
  return ApiResponse.send(
    res,
    201,
    `${items.length} gallery photo(s) uploaded successfully`,
    items,
    { total: items.length }
  );
});

const updateGalleryItem = asyncHandler(async (req, res) => {
  const item = await galleryService.updateGalleryItem(req.params.id, req.body, req.file);
  return ApiResponse.send(res, 200, 'Gallery item updated successfully', item);
});

const deleteGalleryItem = asyncHandler(async (req, res) => {
  const result = await galleryService.deleteGalleryItem(req.params.id);
  return ApiResponse.send(res, 200, 'Gallery item deleted successfully', result);
});

module.exports = {
  getGalleryItems,
  getGalleryItemById,
  createGalleryItem,
  createGalleryItemsBulk,
  updateGalleryItem,
  deleteGalleryItem,
};
