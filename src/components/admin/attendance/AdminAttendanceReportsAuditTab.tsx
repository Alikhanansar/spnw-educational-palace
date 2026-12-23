'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Download,
  Loader2,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { AttendanceAuditLog } from '@/types';
import { attendanceAdminService } from '@/services';
import { formatDateTime } from '@/utils';

export default function AdminAttendanceReportsAuditTab({
  mode,
  selectedDate,
}: {
  mode: 'reports' | 'audit';
  selectedDate: string;
}) {
  const [reportType, setReportType] = useState('daily');
  const [reportMonth, setReportMonth] = useState(selectedDate.slice(0, 7));
  const [reportFrom, setReportFrom] = useState(selectedDate);
  const [reportTo, setReportTo] = useState(selectedDate);
  const [reportPayload, setReportPayload] = useState<Record<
    string,
    unknown
  > | null>(null);
  const [loadingReport, setLoadingReport] = useState(false);

  const [auditLogs, setAuditLogs] = useState<AttendanceAuditLog[]>([]);
  const [actionFilter, setActionFilter] = useState('all');
  const [loadingAudit, setLoadingAudit] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const loadReports = useCallback(async () => {
    setLoadingReport(true);
    setError(null);
    try {
      const rep = await attendanceAdminService.getReports({
        type: reportType,
        date: selectedDate,
        month: reportMonth,
        from: reportFrom,
        to: reportTo,
      });
      setReportPayload(rep);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load attendance report.'
      );
    } finally {
      setLoadingReport(false);
    }
  }, [reportType, selectedDate, reportMonth, reportFrom, reportTo]);

  const loadAudit = useCallback(async () => {
    setLoadingAudit(true);
    setError(null);
    try {
      const logs = await attendanceAdminService.getAuditLogs({
        actionType: actionFilter,
      });
      setAuditLogs(logs);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load audit logs.'
      );
    } finally {
      setLoadingAudit(false);
    }
  }, [actionFilter]);

  useEffect(() => {
    if (mode === 'reports') {
      loadReports();
    } else {
      loadAudit();
    }
  }, [mode, loadReports, loadAudit]);

  if (mode === 'audit') {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4 font-sans">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-[#061D35]">
              Attendance Audit History
            </h3>
            <p className="text-xs text-slate-500">
              History of manual attendance corrections, automatic midnight processing, teacher profile updates, and leave decisions.
            </p>
          </div>
          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            aria-label="Filter Audit Actions"
            className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#061D35]"
          >
            <option value="all">All Actions</option>
            <option value="ATTENDANCE_CORRECTED">Manual Correction</option>
            <option value="CORRECTION_REQUESTED">Correction Requested</option>
            <option value="CORRECTION_CANCELLED">Correction Cancelled</option>
            <option value="CORRECTION_APPROVED">Correction Approved</option>
            <option value="CORRECTION_REJECTED">Correction Rejected</option>
            <option value="GPS_EXCEPTION_APPROVED">GPS Exception Approved</option>
            <option value="AUTO_ABSENCE_PROCESSED">Auto Absent (Midnight)</option>
            <option value="AUTO_LEAVE_MARKED">Auto Leave (Midnight)</option>
            <option value="MISSING_DEPARTURE_FLAGGED">Missing Departure</option>
            <option value="ABSENCE_CONFIRMED">Admin Confirmed Absent</option>
            <option value="LEAVE_APPROVED">Leave Approved</option>
            <option value="LEAVE_REJECTED">Leave Rejected</option>
            <option value="TEACHER_CREATED">Teacher Created</option>
            <option value="TEACHER_PIN_RESET">PIN Reset</option>
            <option value="TEACHER_ACTIVATED">Teacher Activated</option>
            <option value="TEACHER_DEACTIVATED">Teacher Deactivated</option>
          </select>
        </div>

        {loadingAudit ? (
          <div className="py-12 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-[#061D35]" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-3">Timestamp</th>
                  <th className="py-3 px-3">Actor</th>
                  <th className="py-3 px-3">Action</th>
                  <th className="py-3 px-3">Teacher</th>
                  <th className="py-3 px-3">Reason / Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {auditLogs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-8 text-center text-slate-500"
                    >
                      No audit logs recorded yet.
                    </td>
                  </tr>
                ) : (
                  auditLogs.map((log) => (
                    <tr key={log._id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 text-slate-500 whitespace-nowrap">
                        {formatDateTime(log.createdAt)}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-[#061D35]">
                        {log.actorName}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded bg-[#061D35]/10 text-[#061D35] font-mono text-[10px] font-bold">
                          {log.actionType}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">
                        {log.teacherName || '—'}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 max-w-md">
                        {log.note || '—'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  const dailyRows =
    (reportPayload?.rows as Array<Record<string, unknown>>) || [];
  const monthlyRows =
    (reportPayload?.summary as Array<Record<string, unknown>>) || [];
  const genericRecords =
    (reportPayload?.records as Array<Record<string, unknown>>) || [];
  const leaveItems =
    (reportPayload?.items as Array<Record<string, unknown>>) || [];

  return (
    <div className="space-y-5 font-sans">
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-[#061D35]">
              Attendance Reports &amp; CSV Export
            </h3>
            <p className="text-xs text-slate-500">
              Generate daily, monthly, late, absent, missing departure, and leave reports.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              aria-label="Report Type"
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#061D35]"
            >
              <option value="daily">Daily Attendance</option>
              <option value="monthly">Monthly Summary</option>
              <option value="late">Late Arrivals</option>
              <option value="absent">Absences</option>
              <option value="missed_checkout">Missing Departures</option>
              <option value="leaves">Leave History</option>
            </select>

            {reportType === 'monthly' ? (
              <input
                type="month"
                value={reportMonth}
                onChange={(e) => setReportMonth(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#061D35]"
              />
            ) : reportType !== 'daily' ? (
              <>
                <input
                  type="date"
                  value={reportFrom}
                  onChange={(e) => setReportFrom(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
                <input
                  type="date"
                  value={reportTo}
                  onChange={(e) => setReportTo(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </>
            ) : null}

            <button
              type="button"
              onClick={() =>
                attendanceAdminService.downloadCsv({
                  type: reportType,
                  date: selectedDate,
                  month: reportMonth,
                  from: reportFrom,
                  to: reportTo,
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#061D35] text-[#F5B83D] text-xs font-bold cursor-pointer hover:bg-[#082746]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-[#061D35] hover:bg-slate-50 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loadingReport ? (
          <div className="py-10 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-[#061D35]" />
          </div>
        ) : (
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            {reportType === 'monthly' && (
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="py-2.5 px-3">Teacher</th>
                    <th className="py-2.5 px-3">Present</th>
                    <th className="py-2.5 px-3">Late</th>
                    <th className="py-2.5 px-3">Absent</th>
                    <th className="py-2.5 px-3">Leave</th>
                    <th className="py-2.5 px-3">Missing Departure</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {monthlyRows.map((r) => (
                    <tr key={String(r.teacherId)}>
                      <td className="py-2.5 px-3 font-bold text-[#061D35]">
                        {String(r.fullName)} ({String(r.facultyId)})
                      </td>
                      <td className="py-2.5 px-3 text-emerald-700 font-bold">
                        {String(r.presentDays)}
                      </td>
                      <td className="py-2.5 px-3 text-amber-700 font-bold">
                        {String(r.lateDays)}
                      </td>
                      <td className="py-2.5 px-3 text-rose-700 font-bold">
                        {String(r.absentDays)}
                      </td>
                      <td className="py-2.5 px-3 text-indigo-700 font-bold">
                        {String(r.leaveDays)}
                      </td>
                      <td className="py-2.5 px-3 text-orange-700 font-bold">
                        {String(r.missedCheckOuts)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {reportType === 'daily' && (
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="py-2.5 px-3">Teacher</th>
                    <th className="py-2.5 px-3">Arrival</th>
                    <th className="py-2.5 px-3">Departure</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {dailyRows.map((r) => (
                    <tr key={String(r.teacherId)}>
                      <td className="py-2.5 px-3 font-bold text-[#061D35]">
                        {String(r.fullName)} ({String(r.facultyId)})
                      </td>
                      <td className="py-2.5 px-3">
                        {String(r.checkInLabel || '—')}
                      </td>
                      <td className="py-2.5 px-3">
                        {String(r.checkOutLabel || '—')}
                      </td>
                      <td className="py-2.5 px-3 capitalize">
                        {String(r.status).replace(/_/g, ' ')}
                        {r.missingDeparture ? ' (Missing Departure)' : ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {reportType === 'leaves' && (
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="py-2.5 px-3">Teacher</th>
                    <th className="py-2.5 px-3">Dates</th>
                    <th className="py-2.5 px-3">Reason</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {leaveItems.map((l) => {
                    const t = l.teacherId as Record<string, string> | undefined;
                    return (
                      <tr key={String(l._id)}>
                        <td className="py-2.5 px-3 font-bold text-[#061D35]">
                          {t?.fullName || 'Teacher'}
                        </td>
                        <td className="py-2.5 px-3">
                          {String(l.startDate)} – {String(l.endDate)}
                        </td>
                        <td className="py-2.5 px-3">{String(l.reason)}</td>
                        <td className="py-2.5 px-3 capitalize">
                          {String(l.status)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}

            {(reportType === 'late' ||
              reportType === 'absent' ||
              reportType === 'missed_checkout') && (
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3">Teacher</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {genericRecords.map((r) => {
                    const t = r.teacherId as Record<string, string> | undefined;
                    return (
                      <tr key={String(r._id)}>
                        <td className="py-2.5 px-3 font-semibold text-[#061D35]">
                          {String(r.attendanceDate)}
                        </td>
                        <td className="py-2.5 px-3">{t?.fullName || '—'}</td>
                        <td className="py-2.5 px-3 capitalize">
                          {String(r.status).replace(/_/g, ' ')}
                        </td>
                        <td className="py-2.5 px-3">
                          {String(r.adminNote || '—')}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>

      {/* Attendance Policy Reference */}
      <div className="bg-[#F5F8FC] rounded-2xl border border-slate-200 p-4 flex items-start gap-3 text-xs text-slate-600">
        <ShieldCheck className="w-4 h-4 text-[#D49B28] shrink-0 mt-0.5" />
        <div>
          <strong className="text-[#061D35]">SPNW Attendance Schedule (Asia/Karachi):</strong>{' '}
          Expected Arrival 3:00 PM • Present up to 4:00 PM • Late from 4:01 PM • Expected Departure 7:00 PM • Automatic Absence processed daily after 12:00 AM midnight.
        </div>
      </div>
    </div>
  );
}
