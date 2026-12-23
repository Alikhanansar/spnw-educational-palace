'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { AlertCircle, Calendar, Check, Clock, Loader2, X } from 'lucide-react';
import { AttendanceCorrectionRequest, LeaveRequest } from '@/types';
import { attendanceAdminService } from '@/services';
import { formatDateTime } from '@/utils';
import { AttendanceStatusBadge } from './AttendanceStatusBadge';

const formatTime24To12 = (hhmm?: string) => {
  if (!hhmm || !/^\d{2}:\d{2}$/.test(hhmm)) return hhmm || '—';
  const [h, m] = hhmm.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${period}`;
};

export default function AdminAttendanceRequestsTab({
  mode = 'leaves',
  onMutate,
}: {
  mode?: 'leaves' | 'corrections';
  onMutate: () => void;
}) {
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [corrections, setCorrections] = useState<AttendanceCorrectionRequest[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notesById, setNotesById] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (mode === 'corrections') {
        const list = await attendanceAdminService.listCorrections(statusFilter);
        setCorrections(list);
      } else {
        const list = await attendanceAdminService.listLeaves(statusFilter, 'all');
        setLeaves(list);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : mode === 'corrections'
          ? 'Failed to load correction requests.'
          : 'Failed to load leave requests.'
      );
    } finally {
      setLoading(false);
    }
  }, [mode, statusFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleReviewCorrection = async (
    cr: AttendanceCorrectionRequest,
    decision: 'approve' | 'reject'
  ) => {
    const note = (notesById[cr._id] || '').trim();
    if (decision === 'reject' && !note) {
      setError('Please enter an administrative note explaining the rejection.');
      return;
    }
    setBusyId(cr._id);
    setError(null);
    try {
      await attendanceAdminService.reviewCorrection(cr._id, decision, note);
      await loadData();
      onMutate();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to update correction request.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleReviewLeave = async (
    lv: LeaveRequest,
    decision: 'approve' | 'reject'
  ) => {
    const note = (notesById[lv._id] || '').trim();
    setBusyId(lv._id);
    setError(null);
    try {
      if (lv.status === 'cancellation_requested') {
        await attendanceAdminService.reviewLeaveCancellation(
          lv._id,
          decision,
          note
        );
      } else {
        await attendanceAdminService.reviewLeave(lv._id, decision, note);
      }
      await loadData();
      onMutate();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to update leave request.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const isCorrections = mode === 'corrections';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#061D35]">
            {isCorrections
              ? 'Forgotten Check-Out Correction Requests'
              : 'Teacher Leave Requests'}
          </h3>
          <p className="text-xs text-slate-500">
            {isCorrections
              ? 'Review teacher-submitted check-out corrections. Approvals update the attendance record with full audit logging.'
              : 'Review teacher leave requests. Approved leaves automatically appear as Leave in attendance records.'}
          </p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label={isCorrections ? 'Filter Correction Status' : 'Filter Leave Status'}
          className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#061D35]"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#061D35]" />
        </div>
      ) : isCorrections ? (
        corrections.length === 0 ? (
          <div className="py-10 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl">
            No correction requests match this filter.
          </div>
        ) : (
          <div className="space-y-3">
            {corrections.map((cr) => {
              const teacher =
                typeof cr.teacherId === 'object' ? cr.teacherId : null;
              const actionable = cr.status === 'pending';
              return (
                <div
                  key={cr._id}
                  className="p-4 rounded-2xl border border-slate-200 bg-[#F9FBFD] space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-sm text-[#061D35]">
                        {teacher?.fullName || 'Teacher'}{' '}
                        <span className="text-xs font-mono text-slate-500">
                          ({teacher?.facultyId || ''})
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 mt-0.5">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#061D35]">
                          <Calendar className="w-3.5 h-3.5 text-[#D49B28]" />
                          {cr.attendanceDate}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#061D35]">
                          <Clock className="w-3.5 h-3.5 text-[#D49B28]" />
                          Proposed Departure: {formatTime24To12(cr.requestedTimeLabel)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <AttendanceStatusBadge status={cr.status} />
                      <span className="text-[11px] text-slate-400">
                        {formatDateTime(cr.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-slate-100 text-xs text-slate-700">
                    <strong>Reason:</strong> {cr.reason}
                  </div>

                  {actionable ? (
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={notesById[cr._id] || ''}
                        onChange={(e) =>
                          setNotesById((prev) => ({
                            ...prev,
                            [cr._id]: e.target.value,
                          }))
                        }
                        placeholder="Administrative note (required for rejection)..."
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={busyId === cr._id}
                          onClick={() => void handleReviewCorrection(cr, 'approve')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                        <button
                          type="button"
                          disabled={busyId === cr._id}
                          onClick={() => void handleReviewCorrection(cr, 'reject')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-slate-600 space-y-0.5">
                      {cr.adminNote && (
                        <div>
                          <strong>Admin Note:</strong> {cr.adminNote}
                        </div>
                      )}
                      {cr.reviewedAt && (
                        <div className="text-[11px] text-slate-400">
                          Reviewed{cr.reviewedBy?.name ? ` by ${cr.reviewedBy.name}` : ''} on{' '}
                          {formatDateTime(cr.reviewedAt)}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )
      ) : leaves.length === 0 ? (
        <div className="py-10 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl">
          No leave requests match this filter.
        </div>
      ) : (
        <div className="space-y-3">
          {leaves.map((lv) => {
            const teacher =
              typeof lv.teacherId === 'object' ? lv.teacherId : null;
            const actionable =
              lv.status === 'pending' || lv.status === 'cancellation_requested';
            return (
              <div
                key={lv._id}
                className="p-4 rounded-2xl border border-slate-200 bg-[#F9FBFD] space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-sm text-[#061D35]">
                      {teacher?.fullName || 'Teacher'}{' '}
                      <span className="text-xs font-mono text-slate-500">
                        ({teacher?.facultyId || ''})
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-600 mt-0.5">
                      <Calendar className="w-3.5 h-3.5 text-[#D49B28]" />
                      <span className="font-semibold text-[#061D35]">
                        {lv.startDate === lv.endDate
                          ? lv.startDate
                          : `${lv.startDate} to ${lv.endDate}`}{' '}
                        ({lv.totalDays} day{lv.totalDays > 1 ? 's' : ''})
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <AttendanceStatusBadge status={lv.status} />
                    <span className="text-[11px] text-slate-400">
                      {formatDateTime(lv.createdAt)}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white border border-slate-100 text-xs text-slate-700">
                  <strong>Reason:</strong> {lv.reason}
                </div>

                {actionable ? (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={notesById[lv._id] || ''}
                      onChange={(e) =>
                        setNotesById((prev) => ({
                          ...prev,
                          [lv._id]: e.target.value,
                        }))
                      }
                      placeholder="Optional administrative note..."
                      className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={busyId === lv._id}
                        onClick={() => void handleReviewLeave(lv, 'approve')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Approve</span>
                      </button>
                      <button
                        type="button"
                        disabled={busyId === lv._id}
                        onClick={() => void handleReviewLeave(lv, 'reject')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  lv.adminNote && (
                    <div className="text-xs text-slate-600">
                      <strong>Admin Note:</strong> {lv.adminNote}
                    </div>
                  )
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
