import { ApiTestimonial } from '@/services';
import { Testimonial } from '@/types/testimonial';
import { resolveMediaUrl } from '@/utils';

const NON_PORTRAIT_PATH_PREFIXES = [
  '/images/courses/',
  '/images/computer-courses/',
  '/images/classrooms/',
];

export function isApprovedTestimonial(item: ApiTestimonial): boolean {
  return Boolean(item) && item.isActive === true && item.status === 'approved';
}

export function isGenuinePortraitUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  return !NON_PORTRAIT_PATH_PREFIXES.some((prefix) => lower.startsWith(prefix));
}

export function isUnoptimizedImageUrl(url?: string | null): boolean {
  if (!url) return false;
  return (
    url.startsWith('http://') ||
    (url.startsWith('https://') && !url.includes('res.cloudinary.com'))
  );
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function mapPublicTestimonial(item: ApiTestimonial): Testimonial {
  const portraitUrl = isGenuinePortraitUrl(item.image)
    ? resolveMediaUrl(item.image, '')
    : '';

  return {
    id: item._id,
    name: item.name,
    role: item.role || 'Student',
    quote: item.quote,
    image: portraitUrl,
    course: item.course,
    rating: item.rating,
    session: item.session,
  };
}
