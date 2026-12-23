'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Search,
  Trash2,
  Loader2,
  AlertCircle,
  MessageSquare,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ApiEnquiry, EnquiryStatus, enquiriesService } from '@/services';
import { formatDateTime } from '@/utils';
import Modal from '@/components/ui/Modal';

const STATUS_BADGES: Record<EnquiryStatus, string> = {
  new: 'bg-amber-50 text-amber-800 border border-amber-200',
  in_progress: 'bg-sky-50 text-sky-800 border border-sky-200',
  resolved: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
  archived: 'bg-slate-100 text-slate-600 border border-slate-200',
};

export default function AdminEnquiriesPanel({ onMutate }: { onMutate?: () => void }) {
  const [enquiries, setEnquiries] = useState<ApiEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState<{
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [selected, setSelected] = useState<ApiEnquiry | null>(null);
  const [editStatus, setEditStatus] = useState<EnquiryStatus>('new');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await enquiriesService.list({
        status: statusFilter,
        search: search.trim() || undefined,
        page,
        limit: 12,
      });
      setEnquiries(res.items);
      setMeta(res.meta || null);
    } catch (err) {
      setEnquiries([]);
      setMeta(null);
      setError(err instanceof Error ? err.message : 'Failed to load enquiries.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search, page]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  const openManage = (item: ApiEnquiry) => {
    setSelected(item);
    setEditStatus(item.status);
    setEditNotes(item.adminNotes || '');
  };

  const handleSaveStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      await enquiriesService.updateStatus(selected._id, {
        status: editStatus,
        adminNotes: editNotes,
      });
      setSelected(null);
      await loadEnquiries();
      onMutate?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update enquiry.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    try {
      await enquiriesService.remove(id);
      await loadEnquiries();
      onMutate?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete enquiry.');
    }
  };

  const totalPages = meta?.totalPages ?? 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, contact, subject..."
              className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm"
          >
            <option value="all">All Statuses</option>
            <option value="new">New</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <button
          type="button"
          onClick={loadEnquiries}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-[#061D35] cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={loadEnquiries}
            className="px-2.5 py-1 rounded-lg bg-white border border-rose-200 font-semibold hover:bg-rose-100 cursor-pointer shrink-0"
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#061D35]" />
        </div>
      ) : !error && enquiries.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          No enquiries found.
        </div>
      ) : enquiries.length > 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3 px-4">Student / Sender</th>
                  <th className="py-3 px-4">Subject / Course</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Submitted</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {enquiries.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-[#061D35]">{item.name}</div>
                      <div className="text-xs text-slate-500">
                        {item.phone || item.email || item.contact}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-xs font-semibold text-[#061D35]">
                        {item.course || item.subject || 'General Inquiry'}
                      </div>
                      <div className="text-xs text-slate-500 line-clamp-1">{item.message}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
                          STATUS_BADGES[item.status]
                        }`}
                      >
                        {item.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-500">
                      {formatDateTime(item.createdAt)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openManage(item)}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-[#F5B83D] text-[#061D35] cursor-pointer inline-flex items-center gap-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Manage</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item._id)}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 bg-slate-50 text-xs text-slate-600">
              <span>
                Page {meta?.page || page} of {totalPages} ({meta?.total ?? enquiries.length} total)
              </span>
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : null}

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title="Enquiry Details & Follow-up"
        maxWidth="lg"
      >
        {selected && (
          <form onSubmit={handleSaveStatus} className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div><span className="font-bold text-[#061D35]">From:</span> {selected.name}</div>
              <div><span className="font-bold text-[#061D35]">Contact:</span> {selected.phone || selected.email || selected.contact}</div>
              {selected.course && <div><span className="font-bold text-[#061D35]">Course:</span> {selected.course} ({selected.shift || 'Any shift'})</div>}
              <div><span className="font-bold text-[#061D35]">Message:</span> {selected.message}</div>
              <div><span className="font-bold text-[#061D35]">Submitted:</span> {formatDateTime(selected.createdAt)}</div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value as EnquiryStatus)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="new">New</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Admin Notes</label>
              <textarea
                rows={3}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Counselor follow-up notes..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-xl text-sm font-bold bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] cursor-pointer disabled:opacity-60 inline-flex items-center gap-2"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Update Enquiry</span>
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
