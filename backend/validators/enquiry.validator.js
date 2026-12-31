const { z } = require('zod');
const { ADMISSION_PROGRAMS: admissionPrograms } = require('../constants/programs');

const createEnquirySchema = z
  .object({
    name: z.string().trim().min(2, 'Full name must be at least 2 characters').max(100),
    email: z
      .string()
      .trim()
      .pipe(z.union([z.email('Please provide a valid email address'), z.literal('')]))
      .optional(),
    phone: z.string().trim().max(30).optional().or(z.literal('')),
    contact: z.string().trim().max(120).optional().or(z.literal('')),
    subject: z.string().trim().max(160).optional().default('General Academy Inquiry'),
    interest: z
      .enum(['english', 'computer', 'calligraphy', 'admissions', 'general'])
      .optional()
      .default('general'),
    course: z.string().trim().max(160).optional(),
    shift: z.string().trim().max(60).optional(),
    message: z.string().trim().min(5, 'Message must be at least 5 characters').max(2000),
    source: z.enum(['contact', 'enrollment-modal', 'general']).optional().default('contact'),
  })
  .refine(
    (data) => Boolean((data.phone && data.phone.length >= 5) || (data.email && data.email.length >= 5) || (data.contact && data.contact.length >= 5)),
    {
      message: 'Please provide a valid phone number or email address.',
      path: ['contact'],
    }
  )
  .refine(
    (data) =>
      data.source !== 'enrollment-modal' ||
      (typeof data.course === 'string' && admissionPrograms.includes(data.course)),
    {
      message: 'Please select a valid available course.',
      path: ['course'],
    }
  )
  .refine((data) => data.source !== 'enrollment-modal' || data.shift === undefined, {
    message: 'Shift preference is not accepted for enrollment applications.',
    path: ['shift'],
  });

const updateEnquiryStatusSchema = z.object({
  status: z.enum(['new', 'in_progress', 'resolved', 'archived']).optional(),
  adminNotes: z.string().trim().max(1000).optional(),
});

module.exports = {
  createEnquirySchema,
  updateEnquiryStatusSchema,
};
