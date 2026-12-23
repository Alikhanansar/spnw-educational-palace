import { apiRequest } from './api';
import { GalleryCategory } from '@/data/galleryData';

export interface ApiGalleryItem {
  _id: string;
  externalId?: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  categories: Exclude<GalleryCategory, 'all'>[];
  image: string;
  imagePublicId?: string;
  description: string;
  location?: string;
  displayOrder?: number;
  isFeatured?: boolean;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export const galleryService = {
  async list(params?: {
    category?: string;
    featured?: boolean;
    limit?: number;
    includeInactive?: boolean;
    isActive?: boolean;
    search?: string;
  }): Promise<ApiGalleryItem[]> {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'all') query.set('category', params.category);
    if (params?.featured) query.set('featured', 'true');
    if (params?.limit) query.set('limit', String(params.limit));
    if (params?.includeInactive) query.set('includeInactive', 'true');
    if (params?.isActive !== undefined) query.set('isActive', String(params.isActive));
    if (params?.search) query.set('search', params.search);
    const qs = query.toString() ? `?${query.toString()}` : '';
    const res = await apiRequest<ApiGalleryItem[]>(`/gallery${qs}`, {
      method: 'GET',
      cache: 'no-store',
    });
    return res.data || [];
  },

  async create(payload: FormData | Record<string, unknown>): Promise<ApiGalleryItem> {
    const res = await apiRequest<ApiGalleryItem>('/gallery', {
      method: 'POST',
      body: payload,
    });
    return res.data;
  },

  async createBulk(payload: FormData): Promise<ApiGalleryItem[]> {
    const res = await apiRequest<ApiGalleryItem[]>('/gallery/bulk', {
      method: 'POST',
      body: payload,
      timeoutMs: 60000,
    });
    return res.data || [];
  },

  async update(id: string, payload: FormData | Record<string, unknown>): Promise<ApiGalleryItem> {
    const res = await apiRequest<ApiGalleryItem>(`/gallery/${id}`, {
      method: 'PUT',
      body: payload,
    });
    return res.data;
  },

  async remove(id: string): Promise<{ id: string }> {
    const res = await apiRequest<{ id: string }>(`/gallery/${id}`, {
      method: 'DELETE',
    });
    return res.data;
  },
};
