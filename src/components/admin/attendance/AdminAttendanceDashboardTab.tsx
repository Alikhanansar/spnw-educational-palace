'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CalendarOff,
  Clock,
  Download,
  FileEdit,
  History,
  Loader2,
  Search,
  UserCheck,
  Users,
  UserX,
} from 'lucide-react';
import {
  AttendanceDashboardOverview,
  DailyAttendanceRow,
  MonthlyAttendanceSummaryRow,
} from '@/types';
import { attendanceAdminService } from '@/services';
import Modal from '@/components/ui/Modal';
import { AttendanceStatusBadge, TeacherAvatar } from './AttendanceStatusBadge';

const toKarachiHHMM = (iso?: string | null) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(d);
  const h = parts.find((p) => p.type === 'hour')?.value || '00';
  const m = parts.find((p) => p.type === 'minute')?.value || '00';
  return `${h === '24' ? '00' : h}:${m}`;
};

const formatGpsBadgeLabel = (gps?: DailyAttendanceRow['checkInGps']) => {
  if (!gps) return null;
  if (gps.method === 'gps' || gps.status === 'verified') {
    return typeof gps.distanceMeters === 'number'
      ? `GPS Verified (${gps.distanceMeters}m)`
      : 'GPS Verified';
  }
  if (gps.method === 'unverified_gps' || gps.status === 'unverified') {
    return 'GPS Unverified';
  }
  if (gps.method === 'admin_exception') return 'Admin Exception';
  if (gps.method === 'admin_correction') return 'Admin Corrected';
  return 'GPS Unavailable';
};

export default function AdminAttendanceDashboardTab({
  overview,
  selectedDate,
  onDateChange,
  onOpenHistory,
  onRefreshAll,
}: {
  overview: AttendanceDashboardOverview | null;
  selectedDate: string;
  onDateChange: (nextDate: string) => void;
  onOpenHistory: (teacherId: string) => void;
  onRefreshAll: () => void;
}) {
  const [viewMode, setViewMode] = useState<'daily' | 'monthly'>('daily');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [dailyRows, setDailyRows] = useState<DailyAttendanceRow[]>([]);
  const [monthlyMonth, setMonthlyMonth] = useState(
    (selectedDate || new Date().toISOString().slice(0, 10)).slice(0, 7)
  );
  const [monthlyRows, setMonthlyRows] = useState<
    MonthlyAttendanceSummaryRow[]
  >([]);
  const [loadingTable, setLoadingTable] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  // Manual Correction Modal
  const [correctingRow, setCorrectingRow] = useState<DailyAttendanceRow | null>(
    null
  );
  const [correctionStatus, setCorrectionStatus] = useState<
    'present' | 'late' | 'absent' | 'on_leave'
  >('present');
  const [correctionArrival, setCorrectionArrival] = useState('15:00');
  const [correctionDeparture, setCorrectionDeparture] = useState('');
  const [correctionReason, setCorrectionReason] = useState('');
  const [submittingCorrection, setSubmittingCorrection] = useState(false);

  const loadDaily = useCallback(async () => {
    setLoadingTable(true);
    setError(null);
    try {
      const data = await attendanceAdminService.getDaily({
        date: selectedDate,
        status: statusFilter,
        search,
      });
      setDailyRows(data.rows);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load daily attendance.'
      );
    } finally {
      setLoadingTable(false);
    }
  }, [selectedDate, statusFilter, search]);

  const loadMonthly = useCallback(async () => {
    setLoadingTable(true);
    setError(null);
    try {
      const data = await attendanceAdminService.getMonthlySummary(monthlyMonth);
      setMonthlyRows(data.summary);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load monthly summary.'
      );
    } finally {
      setLoadingTable(false);
    }
  }, [monthlyMonth]);

  useEffect(() => {
    if (viewMode === 'daily') {
      loadDaily();
    } else {
      loadMonthly();
    }
  }, [viewMode, loadDaily, loadMonthly]);

  const openCorrectionModal = (row: DailyAttendanceRow) => {
    setCorrectingRow(row);
    const initialStatus =
      row.status === 'present' ||
      row.status === 'late' ||
      row.status === 'absent' ||
      row.status === 'on_leave'
        ? row.status
        : 'present';
    setCorrectionStatus(initialStatus);
    setCorrectionArrival(
      toKarachiHHMM(row.checkInAt) ||
        (initialStatus === 'absent' || initialStatus === 'on_leave'
          ? ''
          : '15:00')
    );
    setCorrectionDeparture(toKarachiHHMM(row.checkOutAt));
    setCorrectionReason('');
    setError(null);
  };

  const handleSaveCorrection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!correctingRow) return;
    setSubmittingCorrection(true);
    setError(null);
    setActionMsg(null);
    try {
      const isAttendanceDay =
        correctionStatus === 'present' || correctionStatus === 'late';
      await attendanceAdminService.correctAttendance({
        teacherId: correctingRow.teacherId,
        attendanceDate: correctingRow.attendanceDate,
        status: correctionStatus,
        arrivalTime: isAttendanceDay
          ? correctionArrival.trim() || null
          : null,
        departureTime: isAttendanceDay
          ? correctionDeparture.trim() || null
          : null,
        reason: correctionReason.trim(),
      });
      setActionMsg(
        `Attendance updated for ${correctingRow.fullName} on ${correctingRow.attendanceDate} and saved to audit log.`
      );
      setCorrectingRow(null);
      await Promise.all([loadDaily(), Promise.resolve(onRefreshAll())]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to save attendance correction.'
      );
    } finally {
      setSubmittingCorrection(false);
    }
  };

  const kpis = overview?.kpis;
  const cards = [
    {
      label: 'Active Faculty',
      value: kpis?.totalRegistered ?? 0,
      icon: <Users className="w-4 h-4 text-[#061D35]" />,
    },
    {
      label: 'Present',
      value: kpis?.presentToday ?? 0,
      icon: <UserCheck className="w-4 h-4 text-emerald-600" />,
    },
    {
      label: 'Late (After 4 PM)',
      value: kpis?.lateArrivals ?? 0,
      icon: <Clock className="w-4 h-4 text-amber-600" />,
    },
    {
      label: 'Absent',
      value: kpis?.absentConfirmed ?? 0,
      icon: <UserX className="w-4 h-4 text-rose-600" />,
    },
    {
      label: 'Leave',
      value: kpis?.onApprovedLeave ?? 0,
      icon: <CalendarOff className="w-4 h-4 text-indigo-600" />,
    },
    {
      label: 'Missing Departure',
      value: kpis?.notCheckedOut ?? 0,
      icon: <AlertTriangle className="w-4 h-4 text-orange-600" />,
    },
  ];

  return (
    <div className="space-y-5 font-sans">
      {/* Compact Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-500">
                {card.label}
              </span>
              {card.icon}
            </div>
            <div className="text-2xl font-bold text-[#061D35] mt-1">
              {card.value}
            </div>
          </div>
        ))}
      </div>

      {actionMsg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          {actionMsg}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
          {error}
        </div>
      )}

      {/* Attendance Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setViewMode('daily')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  viewMode === 'daily'
                    ? 'bg-[#061D35] text-[#F5B83D]'
                    : 'text-slate-600'
                }`}
              >
                Daily Attendance
              </button>
              <button
                type="button"
                onClick={() => setViewMode('monthly')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  viewMode === 'monthly'
                    ? 'bg-[#061D35] text-[#F5B83D]'
                    : 'text-slate-600'
                }`}
              >
                Monthly Summary
              </button>
            </div>

            {viewMode === 'daily' ? (
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => onDateChange(e.target.value)}
                aria-label="Attendance Date"
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#061D35]"
              />
            ) : (
              <input
                type="month"
                value={monthlyMonth}
                onChange={(e) => setMonthlyMonth(e.target.value)}
                aria-label="Attendance Month"
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#061D35]"
              />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {viewMode === 'daily' && (
              <>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search teacher..."
                    className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#F5B83D]"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#061D35]"
                >
                  <option value="all">All Statuses</option>
                  <option value="present">Present</option>
                  <option value="late">Late</option>
                  <option value="absent">Absent</option>
                  <option value="on_leave">Leave</option>
                  <option value="not_checked_in">Pending Arrival</option>
                  <option value="missing_departure">Missing Departure</option>
                </select>
              </>
            )}
            <button
              type="button"
              onClick={() =>
                attendanceAdminService.downloadCsv(
                  viewMode === 'daily'
                    ? { type: 'daily', date: selectedDate }
                    : { type: 'monthly', month: monthlyMonth }
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#061D35] text-[#F5B83D] text-xs font-bold cursor-pointer hover:bg-[#082746]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {loadingTable ? (
          <div className="py-12 flex items-center justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-[#061D35]" />
          </div>
        ) : viewMode === 'daily' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-3">Teacher</th>
                  <th className="py-3 px-3">Arrival</th>
                  <th className="py-3 px-3">Departure</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {dailyRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-8 text-center text-slate-500"
                    >
                      No attendance records match the current filter.
                    </td>
                  </tr>
                ) : (
                  dailyRows.map((row) => (
                    <tr key={row.teacherId} className="hover:bg-slate-50/70">
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2.5">
                          <TeacherAvatar
                            photoUrl={row.photoUrl}
                            fullName={row.fullName}
                            size="sm"
                            cropCoordinates={row.cropCoordinates}
                          />
                          <div>
                            <div className="font-bold text-[#061D35]">
                              {row.fullName}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {row.facultyId} • {row.designation}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 font-semibold text-[#061D35]">
                        <div>{row.checkInLabel || '—'}</div>
                        {row.checkInAt && (
                          <div className="text-[10px] font-medium text-slate-500">
                            {formatGpsBadgeLabel(row.checkInGps) || 'GPS Unavailable'}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-3 font-semibold text-[#061D35]">
                        <div>
                          {row.checkOutLabel ||
                            (row.missingDeparture ? 'Missing' : '—')}
                        </div>
                        {row.checkOutAt && (
                          <div className="text-[10px] font-medium text-slate-500">
                            {formatGpsBadgeLabel(row.checkOutGps) || 'GPS Unavailable'}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex flex-wrap items-center gap-1">
                          <AttendanceStatusBadge status={row.status} />
                          {row.missingDeparture && (
                            <AttendanceStatusBadge status="missing_departure" />
                          )}
                          {row.isCorrected && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                              Corrected
                            </span>
                          )}
                        </div>
                        {row.adminNote && (
                          <div className="text-[10px] text-slate-500 mt-1 max-w-xs truncate">
                            {row.adminNote}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openCorrectionModal(row)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[#061D35] hover:bg-slate-100 font-semibold cursor-pointer"
                          >
                            <FileEdit className="w-3.5 h-3.5 text-[#D49B28]" />
                            <span>Correct</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenHistory(row.teacherId)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 font-semibold cursor-pointer"
                          >
                            <History className="w-3.5 h-3.5" />
                            <span>History</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-3">Teacher</th>
                  <th className="py-3 px-3">Present</th>
                  <th className="py-3 px-3">Late</th>
                  <th className="py-3 px-3">Absent</th>
                  <th className="py-3 px-3">Leave</th>
                  <th className="py-3 px-3">Missing Departure</th>
                  <th className="py-3 px-3 text-right">History</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {monthlyRows.map((row) => (
                  <tr key={row.teacherId} className="hover:bg-slate-50/70">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2.5">
                        <TeacherAvatar
                          photoUrl={row.photoUrl}
                          fullName={row.fullName}
                          size="sm"
                          cropCoordinates={row.cropCoordinates}
                        />
                        <div>
                          <div className="font-bold text-[#061D35]">
                            {row.fullName}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {row.facultyId}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-bold text-emerald-700">
                      {row.presentDays}
                    </td>
                    <td className="py-3 px-3 font-bold text-amber-700">
                      {row.lateDays}
                    </td>
                    <td className="py-3 px-3 font-bold text-rose-700">
                      {row.absentDays}
                    </td>
                    <td className="py-3 px-3 font-bold text-indigo-700">
                      {row.leaveDays}
                    </td>
                    <td className="py-3 px-3 font-bold text-orange-700">
                      {row.missedCheckOuts}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenHistory(row.teacherId)}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 text-[#061D35] hover:bg-slate-50 font-semibold cursor-pointer"
                      >
                        View Log
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Admin Manual Attendance Correction Modal */}
      <Modal
        isOpen={Boolean(correctingRow)}
        onClose={() => setCorrectingRow(null)}
        title={`Correct Attendance — ${correctingRow?.fullName || ''}`}
      >
        <form onSubmit={handleSaveCorrection} className="space-y-4">
          <div className="p-3 rounded-xl bg-[#F5F8FC] border border-slate-200 text-xs text-slate-700 space-y-1">
            <div>
              <strong>Date:</strong> {correctingRow?.attendanceDate}
            </div>
            <div>
              <strong>Current Record:</strong>{' '}
              {correctingRow?.checkInLabel || 'No Arrival'} /{' '}
              {correctingRow?.checkOutLabel || 'No Departure'} (
              {correctingRow?.status})
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#061D35] mb-1">
              Attendance Status *
            </label>
            <select
              value={correctionStatus}
              onChange={(e) => {
                const next = e.target.value as
                  | 'present'
                  | 'late'
                  | 'absent'
                  | 'on_leave';
                setCorrectionStatus(next);
                if (next === 'absent' || next === 'on_leave') {
                  setCorrectionArrival('');
                  setCorrectionDeparture('');
                } else if (!correctionArrival) {
                  setCorrectionArrival(next === 'late' ? '16:10' : '15:00');
                }
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-[#061D35]"
            >
              <option value="present">Present</option>
              <option value="late">Late</option>
              <option value="absent">Absent</option>
              <option value="on_leave">Leave</option>
            </select>
          </div>

          {(correctionStatus === 'present' || correctionStatus === 'late') && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#061D35] mb-1">
                  Arrival Time (PKT)
                </label>
                <input
                  type="time"
                  value={correctionArrival}
                  onChange={(e) => setCorrectionArrival(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-[#061D35]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#061D35] mb-1">
                  Departure Time (PKT)
                </label>
                <input
                  type="time"
                  value={correctionDeparture}
                  onChange={(e) => setCorrectionDeparture(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-[#061D35]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#061D35] mb-1">
              Reason / Explanation for Correction *
            </label>
            <textarea
              required
              minLength={3}
              maxLength={500}
              rows={3}
              value={correctionReason}
              onChange={(e) => setCorrectionReason(e.target.value)}
              placeholder="Explain why this attendance record is being manually corrected..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-[#061D35]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setCorrectingRow(null)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submittingCorrection}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#061D35] text-[#F5B83D] text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              {submittingCorrection && (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              )}
              <span>Save Correction</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
