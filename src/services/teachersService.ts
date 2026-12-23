import { apiRequest } from './api';
import { CropCoordinates } from '@/data/teachersData';

export type AttendanceLinkStatus = 'linked' | 'unlinked' | 'needs_review';

export interface AttendanceLinkProfileSummary {
  id: string;
  facultyId: string;
  fullName: string;
  isActive: boolean;
  isArchived: boolean;
}

export interface AttendanceLinkInfo {
  status: AttendanceLinkStatus;
  reason: string | null;
  count: number;
  profiles: AttendanceLinkProfileSummary[];
}

export interface AttendanceSyncResult {
  status: AttendanceLinkStatus | 'sync_failed';
  reason: string | null;
  updatedCount: number;
  createdAttendanceProfile?: boolean;
  profiles: AttendanceLinkProfileSummary[];
  message: string;
}

export interface AttendanceDiagnosticsMeta {
  orphanedCount: number;
  orphanedProfiles: AttendanceLinkProfileSummary[];
  duplicateCount: number;
  duplicateLinks: Array<{
    publicTeacherId: string;
    profiles: AttendanceLinkProfileSummary[];
  }>;
}

export interface ApiTeacher {
  _id: string;
  externalId?: string;
  facultyGroup: 'director' | 'male' | 'female';
  number?: string;
  name: string;
  role: string;
  designation?: string;
  department?: string;
  qualification?: string;
  gender?: 'male' | 'female';
  category: 'english' | 'computer' | 'special';
  categoryLabel: string;
  bio: string;
  excerpt?: string;
  fullBiography?: string;
  specialties: string;
  image: string;
  imagePublicId?: string;
  fallbackImage?: string;
  cropCoordinates?: CropCoordinates;
  iconType?: string;
  displayOrder?: number;
  isActive: boolean;
  attendanceLink?: AttendanceLinkInfo;
  createdAt?: string;
  updatedAt?: string;
}

export const teachersService = {
  async list(params?: {
    facultyGroup?: string;
    category?: string;
    search?: string;
    includeInactive?: boolean;
    isActive?: boolean;
  }): Promise<ApiTeacher[]> {
    const query = new URLSearchParams();
    if (params?.facultyGroup) query.set('facultyGroup', params.facultyGroup);
    if (params?.category) query.set('category', params.category);
    if (params?.search) query.set('search', params.search);
    if (params?.includeInactive) query.set('includeInactive', 'true');
    if (params?.isActive !== undefined) query.set('isActive', String(params.isActive));
    const qs = query.toString() ? `?${query.toString()}` : '';
    const res = await apiRequest<ApiTeacher[]>(`/teachers${qs}`, {
      method: 'GET',
      cache: 'no-store',
    });
    return res.data || [];
  },

  async listAdmin(params?: {
    facultyGroup?: string;
    category?: string;
    search?: string;
    includeInactive?: boolean;
    isActive?: boolean;
  }): Promise<{
    teachers: ApiTeacher[];
    attendanceDiagnostics: AttendanceDiagnosticsMeta | null;
  }> {
    const query = new URLSearchParams();
    if (params?.facultyGroup) query.set('facultyGroup', params.facultyGroup);
    if (params?.category) query.set('category', params.category);
    if (params?.search) query.set('search', params.search);
    if (params?.includeInactive) query.set('includeInactive', 'true');
    if (params?.isActive !== undefined) query.set('isActive', String(params.isActive));
    const qs = query.toString() ? `?${query.toString()}` : '';
    const res = await apiRequest<ApiTeacher[]>(`/teachers${qs}`, {
      method: 'GET',
      cache: 'no-store',
    });
    const meta = res.meta as
      | { attendanceDiagnostics?: AttendanceDiagnosticsMeta }
      | undefined;
    return {
      teachers: res.data || [],
      attendanceDiagnostics: meta?.attendanceDiagnostics || null,
    };
  },

  async create(payload: FormData | Record<string, unknown>): Promise<ApiTeacher> {
    const res = await apiRequest<ApiTeacher>('/teachers', {
      method: 'POST',
      body: payload,
    });
    return res.data;
  },

  async createWithSync(
    payload: FormData | Record<string, unknown>
  ): Promise<{ teacher: ApiTeacher; attendanceSync: AttendanceSyncResult | null }> {
    const res = await apiRequest<ApiTeacher>('/teachers', {
      method: 'POST',
      body: payload,
    });
    const meta = res.meta as { attendanceSync?: AttendanceSyncResult } | undefined;
    return {
      teacher: res.data,
      attendanceSync: meta?.attendanceSync || null,
    };
  },

  async update(id: string, payload: FormData | Record<string, unknown>): Promise<ApiTeacher> {
    const res = await apiRequest<ApiTeacher>(`/teachers/${id}`, {
      method: 'PUT',
      body: payload,
    });
    return res.data;
  },

  async updateWithSync(
    id: string,
    payload: FormData | Record<string, unknown>
  ): Promise<{ teacher: ApiTeacher; attendanceSync: AttendanceSyncResult | null }> {
    const res = await apiRequest<ApiTeacher>(`/teachers/${id}`, {
      method: 'PUT',
      body: payload,
    });
    const meta = res.meta as { attendanceSync?: AttendanceSyncResult } | undefined;
    return {
      teacher: res.data,
      attendanceSync: meta?.attendanceSync || null,
    };
  },

  async remove(id: string): Promise<{ id: string }> {
    const res = await apiRequest<{ id: string }>(`/teachers/${id}`, {
      method: 'DELETE',
    });
    return res.data;
  },

  async removeWithSync(
    id: string
  ): Promise<{ id: string; attendanceSync: AttendanceSyncResult | null }> {
    const res = await apiRequest<{ id: string }>(`/teachers/${id}`, {
      method: 'DELETE',
    });
    const meta = res.meta as { attendanceSync?: AttendanceSyncResult } | undefined;
    return {
      id: res.data.id,
      attendanceSync: meta?.attendanceSync || null,
    };
  },
};
