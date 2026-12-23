'use client';

import React from 'react';
import { resolveMediaUrl } from '@/utils';

export function TeacherAvatar({
  photoUrl,
  fullName,
  size = 'md',
  cropCoordinates,
}: {
  photoUrl?: string | null;
  fullName: string;
  size?: 'sm' | 'md' | 'lg';
  cropCoordinates?: { bgX?: number; bgY?: number; bgSize?: string } | null;
}) {
  const initials = fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  const sizeClasses =
    size === 'sm'
      ? 'w-8 h-8 text-xs'
      : size === 'lg'
      ? 'w-14 h-14 text-base'
      : 'w-10 h-10 text-xs';

  const objectPosition =
    cropCoordinates &&
    typeof cropCoordinates.bgX === 'number' &&
    typeof cropCoordinates.bgY === 'number'
      ? `${cropCoordinates.bgX}% ${cropCoordinates.bgY}%`
      : undefined;

  if (photoUrl) {
    return (
      <img
        src={resolveMediaUrl(photoUrl)}
        alt={fullName}
        style={objectPosition ? { objectPosition } : undefined}
        className={`${sizeClasses} rounded-full object-cover border border-[#F5B83D]/50 bg-[#061D35] shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${sizeClasses} rounded-full bg-[#061D35] text-[#F5B83D] border border-[#F5B83D]/50 font-bold flex items-center justify-center shrink-0`}
    >
      {initials || 'SP'}
    </div>
  );
}

const STATUS_STYLES: Record<string, { label: string; classes: string }> = {
  present: {
    label: 'Present',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  late: {
    label: 'Late',
    classes: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  not_checked_in: {
    label: 'Pending Arrival',
    classes: 'bg-slate-100 text-slate-600 border-slate-200',
  },
  absent: {
    label: 'Absent',
    classes: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  on_leave: {
    label: 'Leave',
    classes: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  pending: {
    label: 'Pending',
    classes: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  approved: {
    label: 'Approved',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  rejected: {
    label: 'Rejected',
    classes: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  cancelled: {
    label: 'Cancelled',
    classes: 'bg-slate-100 text-slate-600 border-slate-200',
  },
  cancellation_requested: {
    label: 'Cancel Requested',
    classes: 'bg-orange-50 text-orange-800 border-orange-200',
  },
  checked_out: {
    label: 'Departure Recorded',
    classes: 'bg-[#061D35]/10 text-[#061D35] border-[#061D35]/20',
  },
  early_departure: {
    label: 'Departed',
    classes: 'bg-[#061D35]/10 text-[#061D35] border-[#061D35]/20',
  },
  missed: {
    label: 'Missing Departure',
    classes: 'bg-orange-50 text-orange-800 border-orange-200',
  },
  missing_departure: {
    label: 'Missing Departure',
    classes: 'bg-orange-50 text-orange-800 border-orange-200',
  },
};

export function AttendanceStatusBadge({
  status,
  extraLabel,
}: {
  status: string;
  extraLabel?: string;
}) {
  const meta = STATUS_STYLES[status] || {
    label: status,
    classes: 'bg-slate-100 text-slate-700 border-slate-200',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${meta.classes}`}
    >
      {meta.label}
      {extraLabel ? ` (${extraLabel})` : ''}
    </span>
  );
}

export function formatMinutesAsDuration(minutes?: number): string {
  if (!minutes || minutes <= 0) return '—';
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hrs}h ${mins}m`;
}
