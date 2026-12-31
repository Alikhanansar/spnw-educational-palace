export function formatDate(dateInput?: string | Date | null): string {
  if (!dateInput) return 'N/A';
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return 'N/A';

  return new Intl.DateTimeFormat('en-PK', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatDateTime(dateInput?: string | Date | null): string {
  if (!dateInput) return 'N/A';
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return 'N/A';

  return new Intl.DateTimeFormat('en-PK', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

const SAFE_DATA_IMAGE_REGEX = /^data:image\/(?:jpeg|jpg|png|webp|avif);base64,/i;

export function resolveMediaUrl(url?: string | null, fallback = '/images/classrooms/class.jpeg'): string {
  if (!url) return fallback;
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith('//') || /[\u0000-\u001f\u007f]/.test(trimmed)) {
    return fallback;
  }
  if (trimmed.startsWith('/uploads/')) {
    if (trimmed.includes('\\') || trimmed.includes('..')) return fallback;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    const backendOrigin = apiUrl.replace(/\/api\/?$/, '');
    return `${backendOrigin}${trimmed}`;
  }
  if (trimmed.startsWith('/')) {
    if (trimmed.includes('\\') || trimmed.includes('..')) return fallback;
    return trimmed;
  }
  if (SAFE_DATA_IMAGE_REGEX.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return trimmed;
    }
  } catch {
    return fallback;
  }
  return fallback;
}
