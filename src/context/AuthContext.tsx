'use client';

import React, { Suspense, createContext, useCallback, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  getStoredAuthToken,
  setStoredAuthToken,
} from '@/services/api';
import {
  AdminUser,
  authService,
  LoginCredentials,
} from '@/services/authService';

interface AuthContextValue {
  admin: AdminUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<AdminUser>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function PathnameWatcher({ onPathChange }: { onPathChange: (path: string | null) => void }) {
  const pathname = usePathname();

  useEffect(() => {
    onPathChange(pathname);
  }, [pathname, onPathChange]);

  return null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<string | null>(null);
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    const activePath =
      pathname ?? (typeof window !== 'undefined' ? window.location.pathname : null);
    const token = getStoredAuthToken();
    const isProtectedAdminRoute =
      Boolean(activePath?.startsWith('/admin')) && activePath !== '/admin/login';

    if (!token && !isProtectedAdminRoute) {
      setAdmin(null);
      setIsLoading(false);
      return;
    }

    try {
      const profile = await authService.getMe();
      setAdmin(profile);
    } catch {
      setStoredAuthToken(null);
      setAdmin(null);
    } finally {
      setIsLoading(false);
    }
  }, [pathname]);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const result = await authService.login(credentials);
    setAdmin(result.admin);
    return result.admin;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setStoredAuthToken(null);
    setAdmin(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        admin,
        isAuthenticated: Boolean(admin),
        isLoading,
        login,
        logout,
        refreshProfile,
      }}
    >
      <Suspense fallback={null}>
        <PathnameWatcher onPathChange={setPathname} />
      </Suspense>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
