import { apiRequest } from './api';

export type EnquiryStatus = 'new' | 'in_progress' | 'resolved' | 'archived';

export interface ApiEnquiry {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  contact?: string;
  subject?: string;
  interest: 'english' | 'computer' | 'calligraphy' | 'admissions' | 'general';
  course?: string;
  shift?: string;
  message: string;
  source: 'contact' | 'enrollment-modal' | 'general';
  status: EnquiryStatus;
  adminNotes?: string;
  repliedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEnquiryPayload {
  name: string;
  email?: string;
  phone?: string;
  contact?: string;
  subject?: string;
  interest?: 'english' | 'computer' | 'calligraphy' | 'admissions' | 'general';
  course?: string;
  shift?: string;
  message: string;
  source?: 'contact' | 'enrollment-modal' | 'general';
}

export const enquiriesService = {
  async create(
    payload: CreateEnquiryPayload
  ): Promise<{ enquiry: ApiEnquiry; directWhatsAppUrl: string }> {
    const res = await apiRequest<{ enquiry: ApiEnquiry; directWhatsAppUrl: string }>(
      '/enquiries',
      {
        method: 'POST',
        body: payload,
      }
    );
    return res.data;
  },

  async list(params?: {
    status?: string;
    source?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{
    items: ApiEnquiry[];
    meta?: { total?: number; page?: number; limit?: number; totalPages?: number };
  }> {
    const query = new URLSearchParams();
    if (params?.status && params.status !== 'all') query.set('status', params.status);
    if (params?.source && params.source !== 'all') query.set('source', params.source);
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString() ? `?${query.toString()}` : '';
    const res = await apiRequest<ApiEnquiry[]>(`/enquiries${qs}`, { method: 'GET' });
    return {
      items: res.data || [],
      meta: res.meta,
    };
  },

  async updateStatus(
    id: string,
    payload: { status?: EnquiryStatus; adminNotes?: string }
  ): Promise<ApiEnquiry> {
    const res = await apiRequest<ApiEnquiry>(`/enquiries/${id}`, {
      method: 'PATCH',
      body: payload,
    });
    return res.data;
  },

  async remove(id: string): Promise<{ id: string }> {
    const res = await apiRequest<{ id: string }>(`/enquiries/${id}`, {
      method: 'DELETE',
    });
    return res.data;
  },
};
