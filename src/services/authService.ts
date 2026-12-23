import { apiRequest, setStoredAuthToken } from './api';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin';
  isActive: boolean;
  lastLoginAt?: string | null;
  createdAt?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<{ admin: AdminUser; token: string }> {
    const res = await apiRequest<{ admin: AdminUser; token: string }>('/auth/login', {
      method: 'POST',
      body: credentials,
    });
    if (res.data?.token) {
      setStoredAuthToken(res.data.token);
    }
    return res.data;
  },

  async logout(): Promise<void> {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } finally {
      setStoredAuthToken(null);
    }
  },

  async getMe(): Promise<AdminUser> {
    const res = await apiRequest<{ admin: AdminUser }>('/auth/me', {
      method: 'GET',
      cache: 'no-store',
    });
    return res.data.admin;
  },

  async registerAdmin(payload: {
    name: string;
    email: string;
    password: string;
    role?: 'super_admin' | 'admin';
  }): Promise<AdminUser> {
    const res = await apiRequest<{ admin: AdminUser }>('/auth/register', {
      method: 'POST',
      body: payload,
    });
    return res.data.admin;
  },

  async changePassword(payload: {
    currentPassword: string;
    newPassword: string;
  }): Promise<AdminUser> {
    const res = await apiRequest<{ admin: AdminUser; token?: string }>('/auth/change-password', {
      method: 'PUT',
      body: payload,
    });
    if (res.data?.token) {
      setStoredAuthToken(res.data.token);
    }
    return res.data.admin;
  },
};
