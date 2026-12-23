import { apiRequest, getStoredAuthToken } from './api';
import {
  AttendanceAuditLog,
  AttendanceCorrectionRequest,
  AttendanceDashboardOverview,
  AttendanceRecord,
  AttendanceSettings,
  AttendanceTeacherAdmin,
  AttendanceTeacherPublic,
  CorrectionType,
  DailyAttendanceRow,
  LeaveCategory,
  LeaveRequest,
  MonthlyAttendanceSummaryRow,
  TeacherKioskStatusPayload,
} from '@/types';

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'
).replace(/\/$/, '');

export const attendancePublicService = {
  async listTeachers(): Promise<AttendanceTeacherPublic[]> {
    const res = await apiRequest<AttendanceTeacherPublic[]>(
      '/attendance/public/teachers',
      { method: 'GET', cache: 'no-store' }
    );
    return res.data || [];
  },

  async verifyPin(teacherId: string, pin: string): Promise<TeacherKioskStatusPayload> {
    const res = await apiRequest<TeacherKioskStatusPayload>(
      '/attendance/public/verify-pin',
      {
        method: 'POST',
        body: { teacherId, pin },
      }
    );
    return res.data;
  },

  async getMyStatus(token: string): Promise<TeacherKioskStatusPayload> {
    const res = await apiRequest<TeacherKioskStatusPayload>(
      '/attendance/public/my-status',
      {
        method: 'GET',
        headers: { 'x-teacher-session': token },
        cache: 'no-store',
      }
    );
    return res.data;
  },

  async recordArrival(
    token: string,
    gps?: { lat: number; lng: number; accuracy?: number }
  ): Promise<TeacherKioskStatusPayload> {
    const res = await apiRequest<TeacherKioskStatusPayload>(
      '/attendance/public/arrival',
      {
        method: 'POST',
        headers: { 'x-teacher-session': token },
        body: gps ? { gps } : {},
      }
    );
    return res.data;
  },

  async recordDeparture(
    token: string,
    gps?: { lat: number; lng: number; accuracy?: number }
  ): Promise<TeacherKioskStatusPayload> {
    const res = await apiRequest<TeacherKioskStatusPayload>(
      '/attendance/public/departure',
      {
        method: 'POST',
        headers: { 'x-teacher-session': token },
        body: gps ? { gps } : {},
      }
    );
    return res.data;
  },

  async checkIn(
    token: string,
    gps?: { lat: number; lng: number; accuracy?: number }
  ): Promise<TeacherKioskStatusPayload> {
    return this.recordArrival(token, gps);
  },

  async checkOut(
    token: string,
    gps?: { lat: number; lng: number; accuracy?: number }
  ): Promise<TeacherKioskStatusPayload> {
    return this.recordDeparture(token, gps);
  },

  async submitCorrectionRequest(
    token: string,
    payload: {
      attendanceRecordId?: string;
      attendanceDate?: string;
      correctionType: CorrectionType;
      requestedTime: string;
      reason: string;
    }
  ): Promise<TeacherKioskStatusPayload> {
    const res = await apiRequest<TeacherKioskStatusPayload>(
      '/attendance/public/correction-requests',
      {
        method: 'POST',
        headers: { 'x-teacher-session': token },
        body: payload,
      }
    );
    return res.data;
  },

  async cancelCorrectionRequest(
    token: string,
    id: string
  ): Promise<TeacherKioskStatusPayload> {
    const res = await apiRequest<TeacherKioskStatusPayload>(
      `/attendance/public/correction-requests/${id}/cancel`,
      {
        method: 'PATCH',
        headers: { 'x-teacher-session': token },
      }
    );
    return res.data;
  },

  async submitLeaveRequest(
    token: string,
    payload: {
      category: LeaveCategory;
      startDate: string;
      endDate: string;
      reason: string;
    }
  ): Promise<TeacherKioskStatusPayload> {
    const res = await apiRequest<TeacherKioskStatusPayload>(
      '/attendance/public/leave-requests',
      {
        method: 'POST',
        headers: { 'x-teacher-session': token },
        body: payload,
      }
    );
    return res.data;
  },

  async cancelLeaveRequest(
    token: string,
    id: string,
    cancellationReason = ''
  ): Promise<TeacherKioskStatusPayload> {
    const res = await apiRequest<TeacherKioskStatusPayload>(
      `/attendance/public/leave-requests/${id}/cancel`,
      {
        method: 'PATCH',
        headers: { 'x-teacher-session': token },
        body: { cancellationReason },
      }
    );
    return res.data;
  },
};

export const attendanceAdminService = {
  async getOverview(date?: string): Promise<AttendanceDashboardOverview> {
    const qs = date ? `?date=${encodeURIComponent(date)}` : '';
    const res = await apiRequest<AttendanceDashboardOverview>(
      `/admin/attendance/overview${qs}`,
      { method: 'GET', cache: 'no-store' }
    );
    return res.data;
  },

  async getDaily(params?: {
    date?: string;
    status?: string;
    search?: string;
  }): Promise<{ date: string; rows: DailyAttendanceRow[] }> {
    const query = new URLSearchParams();
    if (params?.date) query.set('date', params.date);
    if (params?.status && params.status !== 'all') query.set('status', params.status);
    if (params?.search) query.set('search', params.search);
    const qs = query.toString() ? `?${query.toString()}` : '';
    const res = await apiRequest<{ date: string; rows: DailyAttendanceRow[] }>(
      `/admin/attendance/daily${qs}`,
      { method: 'GET', cache: 'no-store' }
    );
    return res.data;
  },

  async getMonthlySummary(month?: string): Promise<{
    month: string;
    startDate: string;
    endDate: string;
    summary: MonthlyAttendanceSummaryRow[];
  }> {
    const qs = month ? `?month=${encodeURIComponent(month)}` : '';
    const res = await apiRequest<{
      month: string;
      startDate: string;
      endDate: string;
      summary: MonthlyAttendanceSummaryRow[];
    }>(`/admin/attendance/monthly-summary${qs}`, {
      method: 'GET',
      cache: 'no-store',
    });
    return res.data;
  },

  async listTeachers(params?: {
    search?: string;
    isActive?: string;
    includeArchived?: boolean;
  }): Promise<AttendanceTeacherAdmin[]> {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.isActive && params.isActive !== 'all') {
      query.set('isActive', params.isActive);
    }
    if (params?.includeArchived) query.set('includeArchived', 'true');
    const qs = query.toString() ? `?${query.toString()}` : '';
    const res = await apiRequest<AttendanceTeacherAdmin[]>(
      `/admin/attendance/teachers${qs}`,
      { method: 'GET', cache: 'no-store' }
    );
    return res.data || [];
  },

  async createTeacher(
    payload: FormData
  ): Promise<{ teacher: AttendanceTeacherAdmin; assignedPin: string }> {
    const res = await apiRequest<{
      teacher: AttendanceTeacherAdmin;
      assignedPin: string;
    }>('/admin/attendance/teachers', {
      method: 'POST',
      body: payload,
    });
    return res.data;
  },

  async updateTeacher(
    id: string,
    payload: FormData
  ): Promise<AttendanceTeacherAdmin> {
    const res = await apiRequest<AttendanceTeacherAdmin>(
      `/admin/attendance/teachers/${id}`,
      {
        method: 'PATCH',
        body: payload,
      }
    );
    return res.data;
  },

  async resetPin(
    id: string,
    pin?: string
  ): Promise<{ teacher: AttendanceTeacherAdmin; assignedPin: string }> {
    const res = await apiRequest<{
      teacher: AttendanceTeacherAdmin;
      assignedPin: string;
    }>(`/admin/attendance/teachers/${id}/reset-pin`, {
      method: 'PATCH',
      body: pin ? { pin } : {},
    });
    return res.data;
  },

  async toggleActive(id: string): Promise<AttendanceTeacherAdmin> {
    const res = await apiRequest<AttendanceTeacherAdmin>(
      `/admin/attendance/teachers/${id}/toggle-active`,
      { method: 'PATCH' }
    );
    return res.data;
  },

  async deleteTeacher(
    id: string
  ): Promise<{ mode: 'archived' | 'deleted'; id: string; message: string }> {
    const res = await apiRequest<{
      mode: 'archived' | 'deleted';
      id: string;
      message: string;
    }>(`/admin/attendance/teachers/${id}`, {
      method: 'DELETE',
    });
    return res.data;
  },

  async importPublicTeachers(): Promise<
    Array<{ teacher: AttendanceTeacherAdmin; assignedPin: string }>
  > {
    const res = await apiRequest<
      Array<{ teacher: AttendanceTeacherAdmin; assignedPin: string }>
    >('/admin/attendance/teachers/import-public', {
      method: 'POST',
    });
    return res.data || [];
  },

  async getTeacherHistory(teacherId: string): Promise<{
    teacher: AttendanceTeacherAdmin;
    records: AttendanceRecord[];
    leaves: LeaveRequest[];
    corrections: AttendanceCorrectionRequest[];
  }> {
    const res = await apiRequest<{
      teacher: AttendanceTeacherAdmin;
      records: AttendanceRecord[];
      leaves: LeaveRequest[];
      corrections: AttendanceCorrectionRequest[];
    }>(`/admin/attendance/teachers/${teacherId}/history`, {
      method: 'GET',
      cache: 'no-store',
    });
    return res.data;
  },

  async confirmAbsent(payload: {
    teacherId: string;
    attendanceDate: string;
    note?: string;
  }): Promise<AttendanceRecord> {
    const res = await apiRequest<AttendanceRecord>(
      '/admin/attendance/confirm-absent',
      {
        method: 'POST',
        body: payload,
      }
    );
    return res.data;
  },

  async correctAttendance(payload: {
    teacherId: string;
    attendanceDate: string;
    status?: 'present' | 'late' | 'absent' | 'on_leave';
    arrivalTime?: string | null;
    departureTime?: string | null;
    reason: string;
  }): Promise<AttendanceRecord> {
    const res = await apiRequest<AttendanceRecord>(
      '/admin/attendance/correct',
      {
        method: 'POST',
        body: payload,
      }
    );
    return res.data;
  },

  async manualGpsException(payload: {
    teacherId: string;
    attendanceDate: string;
    eventType: 'check_in' | 'check_out';
    time: string;
    note: string;
  }): Promise<AttendanceRecord> {
    const res = await apiRequest<AttendanceRecord>(
      '/admin/attendance/manual-gps-exception',
      {
        method: 'POST',
        body: payload,
      }
    );
    return res.data;
  },

  async listCorrections(status = 'all'): Promise<AttendanceCorrectionRequest[]> {
    const qs = status !== 'all' ? `?status=${encodeURIComponent(status)}` : '';
    const res = await apiRequest<AttendanceCorrectionRequest[]>(
      `/admin/attendance/correction-requests${qs}`,
      { method: 'GET', cache: 'no-store' }
    );
    return res.data || [];
  },

  async reviewCorrection(
    id: string,
    decision: 'approve' | 'reject',
    adminNote: string
  ): Promise<AttendanceCorrectionRequest> {
    const res = await apiRequest<AttendanceCorrectionRequest>(
      `/admin/attendance/correction-requests/${id}/review`,
      {
        method: 'PATCH',
        body: { decision, adminNote },
      }
    );
    return res.data;
  },

  async listLeaves(status = 'all', category = 'all'): Promise<LeaveRequest[]> {
    const query = new URLSearchParams();
    if (status !== 'all') query.set('status', status);
    if (category !== 'all') query.set('category', category);
    const qs = query.toString() ? `?${query.toString()}` : '';
    const res = await apiRequest<LeaveRequest[]>(
      `/admin/attendance/leave-requests${qs}`,
      { method: 'GET', cache: 'no-store' }
    );
    return res.data || [];
  },

  async reviewLeave(
    id: string,
    decision: 'approve' | 'reject',
    adminNote: string
  ): Promise<LeaveRequest> {
    const res = await apiRequest<LeaveRequest>(
      `/admin/attendance/leave-requests/${id}/review`,
      {
        method: 'PATCH',
        body: { decision, adminNote },
      }
    );
    return res.data;
  },

  async reviewLeaveCancellation(
    id: string,
    decision: 'approve' | 'reject',
    adminNote: string
  ): Promise<LeaveRequest> {
    const res = await apiRequest<LeaveRequest>(
      `/admin/attendance/leave-requests/${id}/cancellation-review`,
      {
        method: 'PATCH',
        body: { decision, adminNote },
      }
    );
    return res.data;
  },

  async getReports(params: {
    type: string;
    date?: string;
    month?: string;
    from?: string;
    to?: string;
    teacherId?: string;
  }): Promise<Record<string, unknown>> {
    const query = new URLSearchParams();
    query.set('type', params.type);
    if (params.date) query.set('date', params.date);
    if (params.month) query.set('month', params.month);
    if (params.from) query.set('from', params.from);
    if (params.to) query.set('to', params.to);
    if (params.teacherId) query.set('teacherId', params.teacherId);
    const res = await apiRequest<Record<string, unknown>>(
      `/admin/attendance/reports?${query.toString()}`,
      { method: 'GET', cache: 'no-store' }
    );
    return res.data;
  },

  async downloadCsv(params: {
    type: string;
    date?: string;
    month?: string;
    from?: string;
    to?: string;
    teacherId?: string;
  }): Promise<void> {
    const query = new URLSearchParams();
    query.set('type', params.type);
    if (params.date) query.set('date', params.date);
    if (params.month) query.set('month', params.month);
    if (params.from) query.set('from', params.from);
    if (params.to) query.set('to', params.to);
    if (params.teacherId) query.set('teacherId', params.teacherId);

    const token = getStoredAuthToken();
    const res = await fetch(
      `${API_BASE_URL}/admin/attendance/reports/export?${query.toString()}`,
      {
        method: 'GET',
        credentials: 'include',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }
    );
    if (!res.ok) {
      throw new Error('Failed to export CSV report.');
    }
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `spnw-attendance-${params.type}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  },

  async getAuditLogs(params?: {
    actionType?: string;
    teacherId?: string;
  }): Promise<AttendanceAuditLog[]> {
    const query = new URLSearchParams();
    if (params?.actionType && params.actionType !== 'all') {
      query.set('actionType', params.actionType);
    }
    if (params?.teacherId && params.teacherId !== 'all') {
      query.set('teacherId', params.teacherId);
    }
    const qs = query.toString() ? `?${query.toString()}` : '';
    const res = await apiRequest<AttendanceAuditLog[]>(
      `/admin/attendance/audit-logs${qs}`,
      { method: 'GET', cache: 'no-store' }
    );
    return res.data || [];
  },

  async getSettings(): Promise<AttendanceSettings> {
    const res = await apiRequest<AttendanceSettings>('/admin/attendance/settings', {
      method: 'GET',
      cache: 'no-store',
    });
    return res.data;
  },

  async updateSettings(
    payload: Partial<AttendanceSettings>
  ): Promise<AttendanceSettings> {
    const res = await apiRequest<AttendanceSettings>('/admin/attendance/settings', {
      method: 'PATCH',
      body: payload,
    });
    return res.data;
  },
};
