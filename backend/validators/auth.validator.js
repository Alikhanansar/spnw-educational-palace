const { z } = require('zod');

const strongPasswordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(100, 'Password cannot exceed 100 characters')
  .refine(
    (val) => /[A-Za-z]/.test(val) && /[0-9]/.test(val),
    'Password must contain at least one letter and one number'
  );

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Please provide a valid email address')),
  password: z.string().min(1, 'Password is required'),
});

const registerAdminSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(80),
  email: z.string().trim().toLowerCase().pipe(z.email('Please provide a valid email address')),
  password: strongPasswordSchema,
  role: z.enum(['super_admin', 'admin']).optional().default('admin'),
});

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: strongPasswordSchema,
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: 'New password must be different from your current password.',
    path: ['newPassword'],
  });

module.exports = {
  loginSchema,
  registerAdminSchema,
  changePasswordSchema,
};
