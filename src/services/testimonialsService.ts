import { apiRequest } from './api';

export type TestimonialStatus = 'pending' | 'approved' | 'rejected';

export interface ApiTestimonial {
  _id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  imagePublicId?: string;
  course?: string;
  rating: number;
  session?: string;
  displayOrder?: number;
  isFeatured?: boolean;
  isActive: boolean;
  status?: TestimonialStatus;
  source?: 'admin' | 'student';
  reviewedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface PublicReviewPayload {
  name: string;
  course: string;
  rating: number;
  quote: string;
  website?: string;
}

export const testimonialsService = {
  async list(params?: {
    featured?: boolean;
    includeInactive?: boolean;
    status?: TestimonialStatus | 'all';
  }): Promise<ApiTestimonial[]> {
    const query = new URLSearchParams();
    if (params?.featured) query.set('featured', 'true');
    if (params?.includeInactive) query.set('includeInactive', 'true');
    if (params?.status && params.status !== 'all') query.set('status', params.status);
    const qs = query.toString() ? `?${query.toString()}` : '';
    const res = await apiRequest<ApiTestimonial[]>(`/testimonials${qs}`, {
      method: 'GET',
      cache: 'no-store',
    });
    return res.data || [];
  },

  async submitPublicReview(payload: PublicReviewPayload): Promise<ApiTestimonial> {
    const res = await apiRequest<ApiTestimonial>('/testimonials/submit', {
      method: 'POST',
      body: payload,
    });
    return res.data;
  },

  async create(payload: FormData | Record<string, unknown>): Promise<ApiTestimonial> {
    const res = await apiRequest<ApiTestimonial>('/testimonials', {
      method: 'POST',
      body: payload,
    });
    return res.data;
  },

  async update(
    id: string,
    payload: FormData | Record<string, unknown>
  ): Promise<ApiTestimonial> {
    const res = await apiRequest<ApiTestimonial>(`/testimonials/${id}`, {
      method: 'PUT',
      body: payload,
    });
    return res.data;
  },

  async updateStatus(id: string, status: TestimonialStatus): Promise<ApiTestimonial> {
    const res = await apiRequest<ApiTestimonial>(`/testimonials/${id}/status`, {
      method: 'PATCH',
      body: { status },
    });
    return res.data;
  },

  async remove(id: string): Promise<{ id: string }> {
    const res = await apiRequest<{ id: string }>(`/testimonials/${id}`, {
      method: 'DELETE',
    });
    return res.data;
  },
};
