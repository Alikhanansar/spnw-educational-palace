const { z } = require('zod');

const CONTROL_CHAR_REGEX = /[\u0000-\u001f\u007f]/;

const isSafeImageUrl = (value) => {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed === '') return true;
  if (CONTROL_CHAR_REGEX.test(trimmed)) return false;

  // Reject protocol-relative URLs (e.g., //evil.com/x.png)
  if (trimmed.startsWith('//')) return false;

  // Allow safe local relative image/upload paths without traversal
  if (trimmed.startsWith('/images/') || trimmed.startsWith('/uploads/')) {
    if (trimmed.includes('\\') || trimmed.includes('..')) return false;
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
};

const safeImageUrlSchema = z
  .string()
  .trim()
  .max(2048, 'Image URL cannot exceed 2048 characters')
  .refine(
    isSafeImageUrl,
    'Image URL must be a valid http(s) URL or a safe /images/ or /uploads/ path.'
  );

module.exports = {
  isSafeImageUrl,
  safeImageUrlSchema,
};
