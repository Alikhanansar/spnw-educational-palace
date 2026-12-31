const { z } = require('zod');
const { safeImageUrlSchema } = require('./url.helper');

const parseJsonField = (val) => {
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return undefined;
    try {
      return JSON.parse(trimmed);
    } catch {
      return val;
    }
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

const cropCoordinatesSchema = z.preprocess(
  parseJsonField,
  z
    .object({
      bgX: z.coerce.number().min(0).max(100).optional().default(50),
      bgY: z.coerce.number().min(0).max(100).optional().default(20),
      bgSize: z.string().trim().optional().default('cover'),
    })
    .optional()
);

const iconTypes = [
  'screen',
  'book',
  'headphones',
  'speech',
  'chat',
  'award',
  'pen',
  'badge',
  'desktop',
  'laptop',
  'code',
  'server',
  'database',
  'palette',
  'mic',
  'cap',
  'pentool',
  'quill',
];

const teacherBodyBase = z.object({
  externalId: z.string().trim().optional(),
  facultyGroup: z.enum(['director', 'male', 'female']).optional().default('male'),
  number: z.string().trim().max(10).optional(),
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  role: z.string().trim().min(2, 'Role is required').max(120),
  designation: z.string().trim().max(120).optional(),
  department: z.string().trim().max(140).optional(),
  qualification: z.string().trim().max(160).optional(),
  gender: z.enum(['male', 'female']).optional(),
  category: z.enum(['english', 'computer', 'special']).optional().default('english'),
  categoryLabel: z.string().trim().max(60).optional().default('English Language'),
  bio: z.string().trim().min(5, 'Bio must be at least 5 characters').max(1000),
  excerpt: z.string().trim().max(1000).optional(),
  fullBiography: z.string().trim().max(5000).optional(),
  specialties: z.string().trim().max(200).optional().default('General Instruction'),
  image: safeImageUrlSchema.optional(),
  fallbackImage: safeImageUrlSchema.optional().default('/images/classrooms/class.jpeg'),
  cropCoordinates: cropCoordinatesSchema,
  iconType: z.enum(iconTypes).optional().default('book'),
  displayOrder: z.coerce.number().int().min(0).optional().default(0),
  isActive: z.preprocess(parseBooleanField, z.boolean().optional().default(true)),
});

const createTeacherSchema = teacherBodyBase;
const updateTeacherSchema = teacherBodyBase.partial();

module.exports = {
  createTeacherSchema,
  updateTeacherSchema,
};
