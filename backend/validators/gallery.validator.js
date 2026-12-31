const { z } = require('zod');
const { safeImageUrlSchema } = require('./url.helper');

const ALLOWED_CATEGORIES = ['classrooms', 'events', 'students', 'teachers', 'campus'];

const parseCategories = (val) => {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return undefined;
    if (trimmed.startsWith('[')) {
      try {
        return JSON.parse(trimmed);
      } catch {
        return undefined;
      }
    }
    return trimmed
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return val;
};

const parseBooleanField = (val) => {
  if (typeof val === 'boolean') return val;
  if (typeof val === 'string') {
    if (val.toLowerCase() === 'true') return true;
    if (val.toLowerCase() === 'false') return false;
  }
  return val;
};

const galleryBodyBase = z.object({
  externalId: z.string().trim().optional(),
  title: z.string().trim().min(2, 'Title must be at least 2 characters').max(160),
  caption: z.string().trim().min(2, 'Caption is required').max(80),
  category: z.enum(ALLOWED_CATEGORIES, {
    error: 'Category must be classrooms, events, students, teachers, or campus',
  }),
  categories: z.preprocess(
    parseCategories,
    z
      .array(z.enum(ALLOWED_CATEGORIES))
      .max(ALLOWED_CATEGORIES.length, `At most ${ALLOWED_CATEGORIES.length} categories are allowed`)
      .optional()
  ),
  image: safeImageUrlSchema.optional(),
  description: z.string().trim().min(5, 'Description must be at least 5 characters').max(1000),
  location: z.string().trim().max(160).optional().default('SPNW Educational Palace'),
  displayOrder: z.coerce.number().int().min(0).optional().default(0),
  isFeatured: z.preprocess(parseBooleanField, z.boolean().optional().default(false)),
  isActive: z.preprocess(parseBooleanField, z.boolean().optional().default(true)),
});

const createGallerySchema = galleryBodyBase;
const updateGallerySchema = galleryBodyBase.partial();

const bulkGallerySchema = z.object({
  title: z.string().trim().max(160).optional().default(''),
  caption: z.string().trim().max(80).optional().default(''),
  category: z.enum(ALLOWED_CATEGORIES, {
    error: 'Category must be classrooms, events, students, teachers, or campus',
  }),
  categories: z.preprocess(
    parseCategories,
    z
      .array(z.enum(ALLOWED_CATEGORIES))
      .max(ALLOWED_CATEGORIES.length, `At most ${ALLOWED_CATEGORIES.length} categories are allowed`)
      .optional()
  ),
  description: z.string().trim().max(1000).optional().default(''),
  location: z.string().trim().max(160).optional().default('SPNW Educational Palace'),
  displayOrder: z.coerce.number().int().min(0).optional().default(0),
  isFeatured: z.preprocess(parseBooleanField, z.boolean().optional().default(false)),
  isActive: z.preprocess(parseBooleanField, z.boolean().optional().default(true)),
});

module.exports = {
  createGallerySchema,
  updateGallerySchema,
  bulkGallerySchema,
};
