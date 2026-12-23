'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  CalendarOff,
  ExternalLink,
  FileEdit,
  FileSpreadsheet,
  LayoutDashboard,
  ShieldCheck,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { AttendanceDashboardOverview } from '@/types';
import { attendanceAdminService } from '@/services';
import AdminAttendanceDashboardTab from './AdminAttendanceDashboardTab';
import AdminAttendanceTeachersTab from './AdminAttendanceTeachersTab';
import AdminAttendanceRequestsTab from './AdminAttendanceRequestsTab';
import AdminAttendanceReportsAuditTab from './AdminAttendanceReportsAuditTab';
import AdminTeacherHistoryModal from './AdminTeacherHistoryModal';

type SubTab = 'dashboard' | 'teachers' | 'corrections' | 'leaves' | 'reports' | 'audit';

export default function AdminAttendancePanel() {
  const [subTab, setSubTab] = useState<SubTab>('dashboard');
  const [selectedDate, setSelectedDate] = useState<string>(() =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Karachi' }).format(
      new Date()
    )
  );
  const [overview, setOverview] = useState<AttendanceDashboardOverview | null>(
    null
  );
  const [historyTeacherId, setHistoryTeacherId] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    try {
      const data = await attendanceAdminService.getOverview(selectedDate);
      setOverview(data);
    } catch {
      // Child tabs handle offline / API error banners
    }
  }, [selectedDate]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const pendingLeavesTotal = overview?.pendingCounts.leaves || 0;
  const pendingCorrectionsTotal = overview?.pendingCounts.corrections || 0;

  const subTabs: Array<{
    id: SubTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    {
      id: 'dashboard',
      label: 'Daily Attendance',
      icon: <LayoutDashboard className="w-3.5 h-3.5" />,
    },
    {
      id: 'teachers',
      label: 'Teachers & PINs',
      icon: <Users className="w-3.5 h-3.5" />,
    },
    {
      id: 'corrections',
      label: 'Correction Requests',
      icon: <FileEdit className="w-3.5 h-3.5" />,
      badge: pendingCorrectionsTotal,
    },
    {
      id: 'leaves',
      label: 'Leave Requests',
      icon: <CalendarOff className="w-3.5 h-3.5" />,
      badge: pendingLeavesTotal,
    },
    {
      id: 'reports',
      label: 'Reports & Export',
      icon: <FileSpreadsheet className="w-3.5 h-3.5" />,
    },
    {
      id: 'audit',
      label: 'Audit History',
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <div className="space-y-5 font-sans">
      {/* Navigation Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {subTabs.map((item) => {
            const active = subTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSubTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#061D35] text-[#F5B83D]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#061D35]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && item.badge > 0 ? (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F5B83D] text-[#061D35]">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <Link
          href="/teacher-attendance"
          target="_blank"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-[11px] font-bold text-[#061D35] hover:bg-slate-50"
        >
          <span>Open Teacher Portal</span>
          <ExternalLink className="w-3 h-3 text-[#D49B28]" />
        </Link>
      </div>

      {subTab === 'dashboard' && (
        <AdminAttendanceDashboardTab
          overview={overview}
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          onOpenHistory={(id) => setHistoryTeacherId(id)}
          onRefreshAll={loadOverview}
        />
      )}

      {subTab === 'teachers' && (
        <AdminAttendanceTeachersTab
          onOpenHistory={(id) => setHistoryTeacherId(id)}
          onMutate={loadOverview}
        />
      )}

      {subTab === 'corrections' && (
        <AdminAttendanceRequestsTab mode="corrections" onMutate={loadOverview} />
      )}

      {subTab === 'leaves' && (
        <AdminAttendanceRequestsTab mode="leaves" onMutate={loadOverview} />
      )}

      {(subTab === 'reports' || subTab === 'audit') && (
        <AdminAttendanceReportsAuditTab
          mode={subTab}
          selectedDate={selectedDate}
        />
      )}

      <AdminTeacherHistoryModal
        teacherId={historyTeacherId}
        onClose={() => setHistoryTeacherId(null)}
      />
    </div>
  );
}
