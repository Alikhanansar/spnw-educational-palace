'use client';

import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import {
  AttendanceRecord,
  AttendanceTeacherAdmin,
  LeaveRequest,
} from '@/types';
import { attendanceAdminService } from '@/services';
import Modal from '@/components/ui/Modal';
import {
  AttendanceStatusBadge,
  TeacherAvatar,
} from './AttendanceStatusBadge';

const formatTimePKT = (iso?: string | null) => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Karachi',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(d);
};

export default function AdminTeacherHistoryModal({
  teacherId,
  onClose,
}: {
  teacherId: string | null;
  onClose: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [teacher, setTeacher] = useState<AttendanceTeacherAdmin | null>(null);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!teacherId) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    attendanceAdminService
      .getTeacherHistory(teacherId)
      .then((data) => {
        if (cancelled) return;
        setTeacher(data.teacher);
        setRecords(data.records);
        setLeaves(data.leaves);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Unable to load teacher history.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [teacherId]);

  return (
    <Modal
      isOpen={Boolean(teacherId)}
      onClose={onClose}
      title={
        teacher
          ? `Attendance History — ${teacher.fullName} (${teacher.facultyId})`
          : 'Individual Teacher Attendance History'
      }
      maxWidth="xl"
    >
      {loading ? (
        <div className="py-10 flex justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#061D35]" />
        </div>
      ) : error ? (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
          {error}
        </div>
      ) : (
        <div className="space-y-5 max-h-[75vh] overflow-y-auto pr-1">
          {teacher && (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F5F8FC] border border-slate-200">
              <TeacherAvatar
                photoUrl={teacher.photoUrl}
                fullName={teacher.fullName}
                size="md"
                cropCoordinates={teacher.cropCoordinates}
              />
              <div>
                <div className="font-bold text-[#061D35]">{teacher.fullName}</div>
                <div className="text-xs text-slate-500">
                  {teacher.designation} • {teacher.facultyId}
                </div>
              </div>
            </div>
          )}

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Daily Attendance Log ({records.length})
            </h4>
            {records.length === 0 ? (
              <p className="text-xs text-slate-500">No attendance records yet.</p>
            ) : (
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="py-2 px-3">Date</th>
                      <th className="py-2 px-3">Arrival</th>
                      <th className="py-2 px-3">Departure</th>
                      <th className="py-2 px-3">Status</th>
                      <th className="py-2 px-3">Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {records.map((r) => (
                      <tr key={r._id}>
                        <td className="py-2 px-3 font-semibold text-[#061D35]">
                          {r.attendanceDate}
                        </td>
                        <td className="py-2 px-3">
                          <div>{formatTimePKT(r.checkInAt)}</div>
                          {r.checkInAt && (
                            <div className="text-[10px] text-slate-400">
                              {r.checkInGps?.method === 'gps'
                                ? 'GPS Verified'
                                : r.checkInGps?.method === 'unverified_gps'
                                ? 'GPS Unverified'
                                : r.checkInGps?.method === 'admin_exception'
                                ? 'Admin Exception'
                                : r.checkInGps?.method === 'admin_correction'
                                ? 'Admin Corrected'
                                : 'GPS Unavailable'}
                            </div>
                          )}
                        </td>
                        <td className="py-2 px-3">
                          <div>{formatTimePKT(r.checkOutAt)}</div>
                          {r.checkOutAt && (
                            <div className="text-[10px] text-slate-400">
                              {r.checkOutGps?.method === 'gps'
                                ? 'GPS Verified'
                                : r.checkOutGps?.method === 'unverified_gps'
                                ? 'GPS Unverified'
                                : r.checkOutGps?.method === 'admin_exception'
                                ? 'Admin Exception'
                                : r.checkOutGps?.method === 'admin_correction'
                                ? 'Admin Corrected'
                                : 'GPS Unavailable'}
                            </div>
                          )}
                        </td>
                        <td className="py-2 px-3">
                          <div className="flex flex-wrap gap-1">
                            <AttendanceStatusBadge status={r.status} />
                            {(r.missingDeparture ||
                              (r.checkInAt &&
                                !r.checkOutAt &&
                                ['present', 'late'].includes(r.status))) && (
                              <AttendanceStatusBadge status="missing_departure" />
                            )}
                          </div>
                        </td>
                        <td className="py-2 px-3 text-slate-600">
                          {r.adminNote || '—'}
                          {r.isCorrected && r.originalSnapshot && (
                            <div className="text-[10px] text-amber-700 mt-0.5">
                              Original status: {r.originalSnapshot.status || 'none'}
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Leave History ({leaves.length})
            </h4>
            <div className="space-y-2">
              {leaves.length === 0 ? (
                <p className="text-xs text-slate-500">No leave requests.</p>
              ) : (
                leaves.map((l) => (
                  <div
                    key={l._id}
                    className="p-2.5 rounded-xl border border-slate-200 text-xs flex justify-between items-center gap-2"
                  >
                    <div>
                      <div className="font-semibold text-[#061D35]">
                        {l.startDate} – {l.endDate} ({l.totalDays}d)
                      </div>
                      <div className="text-slate-500">{l.reason}</div>
                      {l.adminNote && (
                        <div className="text-[11px] text-slate-400">
                          Admin Note: {l.adminNote}
                        </div>
                      )}
                    </div>
                    <AttendanceStatusBadge status={l.status} />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
