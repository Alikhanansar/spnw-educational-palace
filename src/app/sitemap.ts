import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/courses', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/courses/english', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/courses/computer', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/courses/tuition', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/teachers', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/gallery', changeFrequency: 'weekly', priority: 0.75 },
    { path: '/testimonials', changeFrequency: 'weekly', priority: 0.75 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  ];

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }));
}
