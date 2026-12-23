import { apiRequest } from './api';
import { ApiEnquiry } from './enquiriesService';

export interface DashboardOverview {
  counts: {
    teachers: {
      total: number;
      active: number;
      byGroup: Record<string, number>;
    };
    gallery: {
      total: number;
      active: number;
      byCategory: Record<string, number>;
    };
    testimonials: {
      total: number;
      active: number;
      approved?: number;
      pending?: number;
      rejected?: number;
    };
    enquiries: {
      total: number;
      byStatus: Record<string, number>;
    };
  };
  recentEnquiries: ApiEnquiry[];
  recentTeachers: Array<{
    _id: string;
    name: string;
    role: string;
    facultyGroup: string;
    image: string;
    createdAt: string;
  }>;
  system: {
    databaseStatus: string;
    databaseName?: string | null;
    cloudinaryConfigured: boolean;
    uptimeSeconds: number;
  };
}

export const dashboardService = {
  async getOverview(): Promise<DashboardOverview> {
    const res = await apiRequest<DashboardOverview>('/dashboard/overview', {
      method: 'GET',
      cache: 'no-store',
    });
    return res.data;
  },
};
