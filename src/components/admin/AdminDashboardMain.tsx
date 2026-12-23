'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Images,
  MessageSquareQuote,
  Inbox,
  ShieldCheck,
  LogOut,
  Database,
  Cloud,
  Loader2,
  RefreshCw,
  AlertCircle,
  CalendarCheck,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DashboardOverview, dashboardService } from '@/services';
import { formatDateTime } from '@/utils';
import AdminTeachersPanel from './AdminTeachersPanel';
import AdminAttendancePanel from './attendance/AdminAttendancePanel';
import AdminGalleryPanel from './AdminGalleryPanel';
import AdminTestimonialsPanel from './AdminTestimonialsPanel';
import AdminEnquiriesPanel from './AdminEnquiriesPanel';
import AdminSecurityPanel from './AdminSecurityPanel';

type AdminTab =
  | 'overview'
  | 'teachers'
  | 'attendance'
  | 'gallery'
  | 'testimonials'
  | 'enquiries'
  | 'security';

export default function AdminDashboardMain() {
  const router = useRouter();
  const { admin, isAuthenticated, isLoading: authLoading, logout } = useAuth();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [loadingOverview, setLoadingOverview] = useState(true);
  const [overviewError, setOverviewError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace('/admin/login');
    }
  }, [authLoading, isAuthenticated, router]);

  const loadOverview = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoadingOverview(true);
    setOverviewError(null);
    try {
      const data = await dashboardService.getOverview();
      setOverview(data);
    } catch (err) {
      setOverview(null);
      setOverviewError(
        err instanceof Error
          ? err.message
          : 'Unable to load dashboard statistics from the backend.'
      );
    } finally {
      setLoadingOverview(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const handleLogout = async () => {
    await logout();
    router.replace('/admin/login');
  };

  if (authLoading || !isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F5F8FC]">
        <div className="flex flex-col items-center gap-3 text-[#061D35]">
          <Loader2 className="w-8 h-8 animate-spin text-[#F5B83D]" />
          <span className="text-sm font-semibold">Verifying admin session...</span>
        </div>
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'teachers', label: 'Teachers', icon: <Users className="w-4 h-4" /> },
    { id: 'attendance', label: 'Attendance', icon: <CalendarCheck className="w-4 h-4" /> },
    { id: 'gallery', label: 'Gallery', icon: <Images className="w-4 h-4" /> },
    { id: 'testimonials', label: 'Testimonials', icon: <MessageSquareQuote className="w-4 h-4" /> },
    { id: 'enquiries', label: 'Enquiries', icon: <Inbox className="w-4 h-4" /> },
    { id: 'security', label: 'Security', icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8FC] pb-16">
      <div className="bg-[#061D35] text-white border-b border-[#082746] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F5B83D] mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>SPNW Admin Dashboard</span>
            </div>
            <h1 className="font-sans text-2xl sm:text-3xl font-bold tracking-[-0.015em] leading-[1.2] text-white">
              Welcome, {admin?.name}
            </h1>
            <p className="text-xs text-slate-300 mt-0.5">
              {admin?.email} • Role:{' '}
              <span className="text-[#F5B83D] uppercase">{admin?.role}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadOverview}
              disabled={loadingOverview}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#F5B83D] ${
                  loadingOverview ? 'animate-spin' : ''
                }`}
              />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-xs font-semibold text-rose-100 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            const pendingCount =
              tab.id === 'testimonials'
                ? overview?.counts.testimonials.pending ?? 0
                : tab.id === 'enquiries'
                ? overview?.counts.enquiries.byStatus.new ?? 0
                : 0;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#061D35] text-[#F5B83D] shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#061D35]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {pendingCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-[#061D35]">
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-8">
            {loadingOverview && !overview ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="w-7 h-7 animate-spin text-[#061D35]" />
              </div>
            ) : overviewError && !overview ? (
              <div className="bg-white rounded-2xl border border-rose-200 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3 text-rose-700 text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
                  <div>
                    <div className="font-bold text-rose-900">
                      Failed to Load Dashboard Overview
                    </div>
                    <p className="text-xs text-rose-700 mt-1">{overviewError}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={loadOverview}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#061D35] hover:bg-[#082746] text-white text-xs font-semibold cursor-pointer shrink-0"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#F5B83D]" />
                  <span>Retry</span>
                </button>
              </div>
            ) : overview ? (
              <>
                {overviewError && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{overviewError}</span>
                    </div>
                    <button
                      type="button"
                      onClick={loadOverview}
                      className="px-2.5 py-1 rounded-lg bg-white border border-rose-200 font-semibold hover:bg-rose-100 cursor-pointer"
                    >
                      Retry
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                    <div className="text-xs font-bold uppercase text-slate-500">
                      Teachers &amp; Directors
                    </div>
                    <div className="text-3xl font-sans font-bold text-[#061D35] mt-2">
                      {overview.counts.teachers.total}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {overview.counts.teachers.active} active profiles
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                    <div className="text-xs font-bold uppercase text-slate-500">
                      Gallery Photos
                    </div>
                    <div className="text-3xl font-sans font-bold text-[#061D35] mt-2">
                      {overview.counts.gallery.total}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {overview.counts.gallery.active} active items
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                    <div className="text-xs font-bold uppercase text-slate-500">
                      Testimonials
                    </div>
                    <div className="text-3xl font-sans font-bold text-[#061D35] mt-2">
                      {overview.counts.testimonials.total}
                    </div>
                    <div className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-2">
                      <span>{overview.counts.testimonials.active} approved</span>
                      {(overview.counts.testimonials.pending ?? 0) > 0 && (
                        <span className="text-amber-700 font-semibold">
                          • {overview.counts.testimonials.pending} pending
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                    <div className="text-xs font-bold uppercase text-slate-500">
                      Student Enquiries
                    </div>
                    <div className="text-3xl font-sans font-bold text-[#061D35] mt-2">
                      {overview.counts.enquiries.total}
                    </div>
                    <div className="text-xs text-amber-700 font-semibold mt-1">
                      {overview.counts.enquiries.byStatus.new ?? 0} new pending
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-sans text-lg sm:text-xl font-bold tracking-[-0.01em] text-[#061D35]">
                        Recent Enquiries
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab('enquiries')}
                        className="text-xs font-semibold text-[#D49B28] hover:underline cursor-pointer"
                      >
                        View all
                      </button>
                    </div>
                    {overview.recentEnquiries.length ? (
                      <div className="divide-y divide-slate-100">
                        {overview.recentEnquiries.map((eq) => (
                          <div
                            key={eq._id}
                            className="py-3 flex items-center justify-between gap-4"
                          >
                            <div className="min-w-0">
                              <div className="font-semibold text-sm text-[#061D35] truncate">
                                {eq.name}
                              </div>
                              <div className="text-xs text-slate-500 truncate">
                                {eq.course || eq.subject || 'Inquiry'} •{' '}
                                {eq.phone || eq.email || eq.contact}
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 capitalize">
                                {eq.status.replace('_', ' ')}
                              </span>
                              <div className="text-[11px] text-slate-400 mt-0.5">
                                {formatDateTime(eq.createdAt)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-500">
                        No enquiries recorded yet.
                      </p>
                    )}
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                    <h2 className="font-sans text-lg sm:text-xl font-bold tracking-[-0.01em] text-[#061D35]">
                      System Health
                    </h2>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                      <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
                        <Database className="w-4 h-4 text-[#061D35]" />
                        <span>
                          MongoDB Atlas
                          {overview.system.databaseName
                            ? ` (${overview.system.databaseName})`
                            : ''}
                        </span>
                      </span>
                      <span
                        className={`font-bold capitalize ${
                          overview.system.databaseStatus === 'connected'
                            ? 'text-emerald-600'
                            : 'text-rose-600'
                        }`}
                      >
                        {overview.system.databaseStatus || 'unknown'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                      <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
                        <Cloud className="w-4 h-4 text-[#061D35]" />
                        <span>Cloudinary Storage</span>
                      </span>
                      <span
                        className={`font-bold ${
                          overview.system.cloudinaryConfigured
                            ? 'text-emerald-600'
                            : 'text-amber-600'
                        }`}
                      >
                        {overview.system.cloudinaryConfigured
                          ? 'Configured'
                          : 'Not Configured'}
                      </span>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
          </div>
        )}

        {activeTab === 'teachers' && <AdminTeachersPanel onMutate={loadOverview} />}
        {activeTab === 'attendance' && <AdminAttendancePanel />}
        {activeTab === 'gallery' && <AdminGalleryPanel onMutate={loadOverview} />}
        {activeTab === 'testimonials' && <AdminTestimonialsPanel onMutate={loadOverview} />}
        {activeTab === 'enquiries' && <AdminEnquiriesPanel onMutate={loadOverview} />}
        {activeTab === 'security' && <AdminSecurityPanel />}
      </div>
    </div>
  );
}
