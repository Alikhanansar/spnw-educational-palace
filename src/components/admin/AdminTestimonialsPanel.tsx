'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Star,
  Loader2,
  Upload,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Clock,
  GraduationCap,
} from 'lucide-react';
import { ApiTestimonial, TestimonialStatus, testimonialsService } from '@/services';
import { formatDateTime, resolveMediaUrl } from '@/utils';
import Modal from '@/components/ui/Modal';

type FilterTab = 'all' | 'pending' | 'approved' | 'rejected';

interface TestimonialFormState {
  name: string;
  role: string;
  course: string;
  session: string;
  rating: number;
  quote: string;
  image: string;
  status: TestimonialStatus;
  isFeatured: boolean;
  isActive: boolean;
}

const emptyTestimonialForm: TestimonialFormState = {
  name: '',
  role: 'Student',
  course: '',
  session: '',
  rating: 5,
  quote: '',
  image: '/images/courses/compter%20images/hero_classroom_student.jpg',
  status: 'approved',
  isFeatured: true,
  isActive: true,
};

function getEffectiveStatus(item: ApiTestimonial): TestimonialStatus {
  if (
    item.status === 'pending' ||
    item.status === 'approved' ||
    item.status === 'rejected'
  ) {
    return item.status;
  }
  return item.isActive ? 'approved' : 'rejected';
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

const STATUS_BADGE_STYLES: Record<TestimonialStatus, string> = {
  pending: 'bg-amber-50 text-amber-800 border border-amber-200',
  approved: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  rejected: 'bg-rose-50 text-rose-700 border border-rose-200',
};

const STATUS_LABELS: Record<TestimonialStatus, string> = {
  pending: 'Pending Approval',
  approved: 'Approved',
  rejected: 'Rejected',
};

export default function AdminTestimonialsPanel({
  onMutate,
}: {
  onMutate?: () => void;
}) {
  const [items, setItems] = useState<ApiTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<FilterTab>('all');
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<TestimonialFormState>(emptyTestimonialForm);
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const loadTestimonials = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await testimonialsService.list({ includeInactive: true });
      setItems(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load testimonials.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTestimonials();
  }, [loadTestimonials]);

  const counts = useMemo(() => {
    const summary = { all: items.length, pending: 0, approved: 0, rejected: 0 };
    for (const item of items) {
      const status = getEffectiveStatus(item);
      summary[status] += 1;
    }
    return summary;
  }, [items]);

  const filteredItems = useMemo(() => {
    const list =
      filterTab === 'all'
        ? items
        : items.filter((item) => getEffectiveStatus(item) === filterTab);

    // Keep pending reviews visible at the top in "all" view for fast moderation
    return [...list].sort((a, b) => {
      const sa = getEffectiveStatus(a);
      const sb = getEffectiveStatus(b);
      if (filterTab === 'all') {
        if (sa === 'pending' && sb !== 'pending') return -1;
        if (sb === 'pending' && sa !== 'pending') return 1;
      }
      return 0;
    });
  }, [items, filterTab]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyTestimonialForm);
    setFile(null);
    setIsModalOpen(true);
  };

  const openEdit = (t: ApiTestimonial) => {
    const effectiveStatus = getEffectiveStatus(t);
    setEditingId(t._id);
    setForm({
      name: t.name,
      role: t.role || 'Student',
      course: t.course || '',
      session: t.session || '',
      rating: t.rating || 5,
      quote: t.quote,
      image: t.image || '',
      status: effectiveStatus,
      isFeatured: t.isFeatured ?? false,
      isActive: effectiveStatus === 'approved',
    });
    setFile(null);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('role', form.role || 'Student');
      if (form.course) fd.append('course', form.course);
      if (form.session) fd.append('session', form.session);
      fd.append('rating', String(form.rating));
      fd.append('quote', form.quote);
      fd.append('status', form.status);
      fd.append('isFeatured', String(form.isFeatured));
      fd.append('isActive', String(form.status === 'approved'));
      if (form.image && !file) fd.append('image', form.image);
      if (file) fd.append('image', file);

      if (editingId) {
        await testimonialsService.update(editingId, fd);
      } else {
        await testimonialsService.create(fd);
      }

      setIsModalOpen(false);
      await loadTestimonials();
      onMutate?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to save testimonial.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id: string, status: TestimonialStatus) => {
    setActionLoadingId(id);
    setError(null);
    try {
      await testimonialsService.updateStatus(id, status);
      await loadTestimonials();
      onMutate?.();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : `Failed to mark review as ${status}.`
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleToggleFeatured = async (item: ApiTestimonial) => {
    setActionLoadingId(item._id);
    setError(null);
    try {
      await testimonialsService.update(item._id, {
        isFeatured: !item.isFeatured,
      });
      await loadTestimonials();
      onMutate?.();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to update homepage featured status.'
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete review from "${name}" permanently?`)) return;
    setActionLoadingId(id);
    setError(null);
    try {
      await testimonialsService.remove(id);
      await loadTestimonials();
      onMutate?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to delete testimonial.'
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const filterButtons: Array<{
    id: FilterTab;
    label: string;
    count: number;
  }> = [
    { id: 'all', label: 'All Reviews', count: counts.all },
    { id: 'pending', label: 'Pending', count: counts.pending },
    { id: 'approved', label: 'Approved', count: counts.approved },
    { id: 'rejected', label: 'Rejected', count: counts.rejected },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {filterButtons.map((tab) => {
            const active = filterTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#061D35] text-[#F5B83D] border-[#061D35] shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-[#061D35]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    active
                      ? 'bg-[#F5B83D]/20 text-[#F5B83D]'
                      : tab.id === 'pending' && tab.count > 0
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#061D35] hover:bg-[#082746] text-white text-sm font-semibold cursor-pointer shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4 text-[#F5B83D]" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#061D35]" />
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          {filterTab === 'all'
            ? 'No testimonials or student reviews found yet.'
            : `No ${filterTab} reviews found.`}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredItems.map((item) => {
            const status = getEffectiveStatus(item);
            const rating = Math.min(5, Math.max(1, Math.round(item.rating || 5)));
            const isBusy = actionLoadingId === item._id;

            return (
              <div
                key={item._id}
                className={`bg-white rounded-2xl border p-5 shadow-xs flex flex-col justify-between transition-all ${
                  status === 'pending'
                    ? 'border-amber-300 ring-1 ring-amber-200/70'
                    : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < rating
                              ? 'fill-[#F5B83D] text-[#D49B28]'
                              : 'text-slate-200'
                          }`}
                        />
                      ))}
                      <span className="text-xs font-bold text-[#061D35] ml-1">
                        {rating}.0
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {item.source === 'student' && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F5F8FC] text-[#061D35] border border-slate-200">
                          Student Submission
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${STATUS_BADGE_STYLES[status]}`}
                      >
                        {status === 'pending' && <Clock className="w-3 h-3" />}
                        {status === 'approved' && (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                        {status === 'rejected' && <XCircle className="w-3 h-3" />}
                        <span>{STATUS_LABELS[status]}</span>
                      </span>
                    </div>
                  </div>

                  {item.course && (
                    <div className="mb-2.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#F5F8FC] text-[#061D35] border border-slate-200 px-2.5 py-1 rounded-lg">
                        <GraduationCap className="w-3.5 h-3.5 text-[#D49B28]" />
                        <span>{item.course}</span>
                      </span>
                    </div>
                  )}

                  <p className="text-sm text-slate-700 italic leading-relaxed mb-4">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {item.image ? (
                        <img
                          src={resolveMediaUrl(item.image)}
                          alt={item.name}
                          className="w-10 h-10 rounded-full object-cover border border-[#F5B83D] shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#061D35] border border-[#F5B83D] flex items-center justify-center shrink-0">
                          <span className="font-serif text-xs font-bold text-[#F5B83D]">
                            {getInitials(item.name)}
                          </span>
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-[#061D35] truncate">
                          {item.name}
                        </div>
                        <div className="text-xs text-slate-500 truncate">
                          {item.role || 'Student'}
                          {item.createdAt
                            ? ` • ${formatDateTime(item.createdAt)}`
                            : ''}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => openEdit(item)}
                        aria-label={`Edit review from ${item.name}`}
                        className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer disabled:opacity-50"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleDelete(item._id, item.name)}
                        aria-label={`Delete review from ${item.name}`}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Moderation Actions */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {status !== 'approved' && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleStatusChange(item._id, 'approved')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {isBusy ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        )}
                        <span>Approve</span>
                      </button>
                    )}

                    {status !== 'rejected' && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleStatusChange(item._id, 'rejected')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition-colors cursor-pointer disabled:opacity-60"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                    )}

                    {status === 'approved' && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleToggleFeatured(item)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-60 ${
                          item.isFeatured
                            ? 'bg-[#FFF8E7] text-[#B88318] border-[#F5B83D] hover:bg-[#FEF0CD]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${
                            item.isFeatured ? 'fill-[#F5B83D] text-[#D49B28]' : 'text-slate-400'
                          }`}
                        />
                        <span>{item.isFeatured ? 'Featured' : 'Feature'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDelete(item._id, item.name)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-colors cursor-pointer disabled:opacity-60 ml-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? 'Edit Testimonial' : 'Add Student Testimonial'}
        maxWidth="xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Student Name *
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Role / Program
              </label>
              <input
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Course Studied
              </label>
              <input
                value={form.course}
                onChange={(e) => setForm({ ...form, course: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Rating (1–5)
              </label>
              <select
                value={form.rating}
                onChange={(e) =>
                  setForm({ ...form, rating: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} Stars
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Review / Quote *
            </label>
            <textarea
              required
              rows={3}
              value={form.quote}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Moderation Status
              </label>
              <select
                value={form.status}
                onChange={(e) => {
                  const nextStatus = e.target.value as TestimonialStatus;
                  setForm({
                    ...form,
                    status: nextStatus,
                    isActive: nextStatus === 'approved',
                  });
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Upload Photo
              </label>
              <label className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-slate-300 text-xs text-slate-600 cursor-pointer hover:border-[#F5B83D]">
                <Upload className="w-4 h-4 text-[#D49B28]" />
                <span className="truncate">
                  {file ? file.name : 'Choose photo...'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </label>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Or Image Path
              </label>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-5">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) =>
                  setForm({ ...form, isFeatured: e.target.checked })
                }
              />
              <span>Featured on Home</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl text-sm font-bold bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] cursor-pointer disabled:opacity-60 inline-flex items-center gap-2"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{editingId ? 'Save Changes' : 'Add Testimonial'}</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
