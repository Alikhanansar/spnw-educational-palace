const { z } = require('zod');

const parseBooleanField = (val) => {
  if (typeof val === 'boolean') return val;
  if (typeof val === 'string') {
    if (val.toLowerCase() === 'true') return true;
    if (val.toLowerCase() === 'false') return false;
  }
  return val;
};

const sanitizeText = (allowNewlines = false) => (val) => {
  if (typeof val !== 'string') return val;
  // Strip HTML tags and unsafe ASCII control characters before validation
  let cleaned = val
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');

  if (allowNewlines) {
    cleaned = cleaned.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n');
  } else {
    cleaned = cleaned.replace(/\s+/g, ' ');
  }

  return cleaned.trim();
};

const sanitizedString = (allowNewlines = false) =>
  z.preprocess(sanitizeText(allowNewlines), z.string());

const testimonialStatusEnum = z.enum(['pending', 'approved', 'rejected']);

const testimonialBodyBase = z.object({
  name: sanitizedString(false)
    .pipe(z.string().min(2, 'Student name must be at least 2 characters').max(100)),
  role: sanitizedString(false)
    .pipe(z.string().min(2, 'Role is required').max(120))
    .optional()
    .default('Student'),
  quote: sanitizedString(true)
    .pipe(z.string().min(10, 'Review must be at least 10 characters').max(1200)),
  image: z.string().trim().optional(),
  course: sanitizedString(false).pipe(z.string().max(140)).optional(),
  rating: z.coerce.number().int().min(1).max(5).optional().default(5),
  session: sanitizedString(false).pipe(z.string().max(60)).optional(),
  displayOrder: z.coerce.number().int().min(0).optional().default(0),
  isFeatured: z.preprocess(parseBooleanField, z.boolean().optional().default(true)),
  isActive: z.preprocess(parseBooleanField, z.boolean().optional().default(true)),
  status: testimonialStatusEnum.optional(),
});

const submitPublicReviewSchema = z
  .object({
    name: sanitizedString(false).pipe(
      z
        .string()
        .min(2, 'Full name must be at least 2 characters.')
        .max(100, 'Full name cannot exceed 100 characters.')
    ),
    course: sanitizedString(false).pipe(
      z
        .string()
        .min(2, 'Please enter the course you studied.')
        .max(140, 'Course name cannot exceed 140 characters.')
    ),
    rating: z.coerce
      .number({
        invalid_type_error: 'Please select a star rating between 1 and 5.',
      })
      .int('Star rating must be a whole number between 1 and 5.')
      .min(1, 'Star rating must be between 1 and 5.')
      .max(5, 'Star rating must be between 1 and 5.'),
    quote: sanitizedString(true).pipe(
      z
        .string()
        .min(10, 'Written review must be at least 10 characters.')
        .max(1200, 'Written review cannot exceed 1200 characters.')
    ),
    website: z
      .string()
      .max(0, 'Unable to submit review.')
      .optional()
      .default(''),
  })
  .strict();

const updateTestimonialStatusSchema = z
  .object({
    status: testimonialStatusEnum,
  })
  .strict();

const createTestimonialSchema = testimonialBodyBase;
const updateTestimonialSchema = testimonialBodyBase.partial();

module.exports = {
  createTestimonialSchema,
  updateTestimonialSchema,
  submitPublicReviewSchema,
  updateTestimonialStatusSchema,
};
