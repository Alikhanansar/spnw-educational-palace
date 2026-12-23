'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Loader2,
  Upload,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  Link2,
  Eye,
  EyeOff,
  RefreshCw,
} from 'lucide-react';
import {
  ApiTeacher,
  AttendanceDiagnosticsMeta,
  AttendanceLinkInfo,
  AttendanceSyncResult,
  teachersService,
} from '@/services';
import { resolveMediaUrl } from '@/utils';
import Modal from '@/components/ui/Modal';

interface TeacherFormState {
  name: string;
  role: string;
  designation: string;
  facultyGroup: 'director' | 'male' | 'female';
  category: 'english' | 'computer' | 'special';
  categoryLabel: string;
  specialties: string;
  qualification: string;
  department: string;
  number: string;
  bio: string;
  excerpt: string;
  fullBiography: string;
  image: string;
  displayOrder: number;
  isActive: boolean;
}

const emptyForm: TeacherFormState = {
  name: '',
  role: '',
  designation: '',
  facultyGroup: 'male',
  category: 'english',
  categoryLabel: 'English Language',
  specialties: '',
  qualification: '',
  department: '',
  number: '',
  bio: '',
  excerpt: '',
  fullBiography: '',
  image: '',
  displayOrder: 0,
  isActive: true,
};

const formatLinkReason = (reason?: string | null) => {
  switch (reason) {
    case 'public_teacher_deactivated':
      return 'Public inactive • Attendance active';
    case 'attendance_archived':
      return 'Attendance archived';
    case 'metadata_mismatch':
      return 'Metadata differs';
    case 'duplicate_links':
      return 'Duplicate attendance links';
    default:
      return reason || 'Manual review needed';
  }
};

function AttendanceLinkBadge({ link }: { link?: AttendanceLinkInfo }) {
  if (!link || link.status === 'unlinked') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
        Unlinked
      </span>
    );
  }

  const facultyCodes = link.profiles.map((p) => p.facultyId).join(', ');
  if (link.status === 'needs_review') {
    return (
      <div className="space-y-0.5">
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
          <AlertTriangle className="w-3 h-3 text-amber-700" />
          <span>Needs Review{facultyCodes ? ` (${facultyCodes})` : ''}</span>
        </span>
        {link.reason && (
          <div className="text-[10px] text-amber-800 font-medium">
            {formatLinkReason(link.reason)}
          </div>
        )}
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
      <Link2 className="w-3 h-3" />
      <span>Linked{facultyCodes ? ` (${facultyCodes})` : ''}</span>
    </span>
  );
}

export default function AdminTeachersPanel({ onMutate }: { onMutate?: () => void }) {
  const [teachers, setTeachers] = useState<ApiTeacher[]>([]);
  const [diagnostics, setDiagnostics] = useState<AttendanceDiagnosticsMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'hidden'>('all');
  const [error, setError] = useState<string | null>(null);
  const [syncNotice, setSyncNotice] = useState<AttendanceSyncResult | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<TeacherFormState>(emptyForm);
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const loadTeachers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { teachers: data, attendanceDiagnostics } =
        await teachersService.listAdmin({
          includeInactive: true,
          facultyGroup: groupFilter !== 'all' ? groupFilter : undefined,
          isActive:
            statusFilter === 'all' ? undefined : statusFilter === 'published',
          search: search.trim() || undefined,
        });
      setTeachers(data);
      setDiagnostics(attendanceDiagnostics);
    } catch (err) {
      setTeachers([]);
      setDiagnostics(null);
      setError(err instanceof Error ? err.message : 'Failed to load teachers.');
    } finally {
      setLoading(false);
    }
  }, [groupFilter, statusFilter, search]);

  useEffect(() => {
    loadTeachers();
  }, [loadTeachers]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFile(null);
    setModalError(null);
    setIsModalOpen(true);
  };

  const openEdit = (t: ApiTeacher) => {
    setEditingId(t._id);
    setForm({
      name: t.name || '',
      role: t.role || '',
      designation: t.designation || '',
      facultyGroup: t.facultyGroup || 'male',
      category: t.category || 'english',
      categoryLabel: t.categoryLabel || 'English Language',
      specialties: t.specialties || '',
      qualification: t.qualification || '',
      department: t.department || '',
      number: t.number || '',
      bio: t.bio || '',
      excerpt: t.excerpt || '',
      fullBiography: t.fullBiography || '',
      image: t.image || '',
      displayOrder: t.displayOrder ?? 0,
      isActive: t.isActive ?? true,
    });
    setFile(null);
    setModalError(null);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setModalError(null);

    try {
      const fd = new FormData();
      fd.append('name', form.name.trim());
      fd.append('role', form.role.trim());
      fd.append('designation', form.designation.trim());
      fd.append('facultyGroup', form.facultyGroup);
      fd.append('gender', form.facultyGroup === 'female' ? 'female' : 'male');
      fd.append('category', form.category);
      fd.append('categoryLabel', form.categoryLabel.trim() || 'English Language');
      fd.append('specialties', form.specialties.trim() || 'General Instruction');
      fd.append('qualification', form.qualification.trim());
      fd.append('department', form.department.trim());
      fd.append('number', form.number.trim());
      fd.append('bio', form.bio.trim());
      fd.append('excerpt', form.excerpt.trim());
      fd.append('fullBiography', form.fullBiography.trim());
      fd.append('displayOrder', String(Math.max(0, Number(form.displayOrder) || 0)));
      fd.append('isActive', String(form.isActive));
      if (file) {
        fd.append('image', file);
      } else if (editingId || form.image.trim()) {
        fd.append('image', form.image.trim());
      }

      if (editingId) {
        const res = await teachersService.updateWithSync(editingId, fd);
        setSyncNotice(res.attendanceSync);
      } else {
        const res = await teachersService.createWithSync(fd);
        setSyncNotice(res.attendanceSync);
      }

      setIsModalOpen(false);
      await loadTeachers();
      onMutate?.();
    } catch (err) {
      setModalError(
        err instanceof Error ? err.message : 'Failed to save teacher profile.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (t: ApiTeacher) => {
    setBusyId(t._id);
    setError(null);
    try {
      const res = await teachersService.updateWithSync(t._id, {
        isActive: !t.isActive,
      });
      setSyncNotice(res.attendanceSync);
      await loadTeachers();
      onMutate?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to update publish status.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete public teacher profile "${name}"? Any linked attendance profile and historical attendance records will be preserved.`)) return;
    setBusyId(id);
    setError(null);
    try {
      const res = await teachersService.removeWithSync(id);
      setSyncNotice(res.attendanceSync);
      await loadTeachers();
      onMutate?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete teacher.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search faculty..."
              className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B83D]"
            />
          </div>
          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B83D]"
          >
            <option value="all">All Groups</option>
            <option value="director">Managing Directors</option>
            <option value="male">Male Faculty</option>
            <option value="female">Female Faculty</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'all' | 'published' | 'hidden')
            }
            className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B83D]"
          >
            <option value="all">All Visibility</option>
            <option value="published">Published Only</option>
            <option value="hidden">Unpublished Only</option>
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadTeachers}
            disabled={loading}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-[#061D35] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#061D35] hover:bg-[#082746] text-white text-sm font-semibold cursor-pointer shadow-sm"
          >
            <Plus className="w-4 h-4 text-[#F5B83D]" />
            <span>Add Teacher</span>
          </button>
        </div>
      </div>

      {diagnostics &&
        (diagnostics.orphanedCount > 0 || diagnostics.duplicateCount > 0) && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-bold">
                Attendance Link Reconciliation Needed
              </div>
              {diagnostics.orphanedCount > 0 && (
                <div>
                  Orphaned attendance link(s) (public profile missing):{' '}
                  <strong>
                    {diagnostics.orphanedProfiles
                      .map((p) => `${p.fullName} (${p.facultyId})`)
                      .join(', ')}
                  </strong>
                </div>
              )}
              {diagnostics.duplicateCount > 0 && (
                <div>
                  Duplicate attendance link(s):{' '}
                  <strong>
                    {diagnostics.duplicateLinks
                      .map((d) => d.profiles.map((p) => p.facultyId).join(' & '))
                      .join('; ')}
                  </strong>
                </div>
              )}
            </div>
          </div>
        )}

      {syncNotice && (
        <div
          role="status"
          className={`p-3.5 rounded-xl border text-xs flex items-center justify-between gap-3 ${
            syncNotice.status === 'sync_failed'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : syncNotice.status === 'needs_review'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : syncNotice.status === 'linked'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}
        >
          <div className="flex items-center gap-2">
            {syncNotice.status === 'sync_failed' ? (
              <AlertCircle className="w-4 h-4 shrink-0" />
            ) : syncNotice.status === 'needs_review' ? (
              <AlertTriangle className="w-4 h-4 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            )}
            <span>{syncNotice.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setSyncNotice(null)}
            className="text-[11px] font-bold underline cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={loadTeachers}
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
      ) : !error && teachers.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          No teacher profiles found in MongoDB yet. Click &ldquo;Add Teacher&rdquo; or run the backend seed script.
        </div>
      ) : teachers.length > 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3 px-4">Order</th>
                  <th className="py-3 px-4">Teacher</th>
                  <th className="py-3 px-4">Group</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Attendance Link</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {teachers.map((t) => {
                  const isBusy = busyId === t._id;
                  return (
                    <tr key={t._id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap">
                        {t.displayOrder ?? 0}
                        {t.number ? ` (#${t.number})` : ''}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={resolveMediaUrl(t.image)}
                            alt={t.name}
                            className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                          />
                          <div>
                            <div className="font-semibold text-[#061D35]">{t.name}</div>
                            <div className="text-xs text-slate-500">
                              {t.designation || t.role}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 capitalize text-xs font-medium text-slate-700">
                        {t.facultyGroup}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600">
                        {t.categoryLabel}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                            t.isActive
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {t.isActive ? 'Published' : 'Unpublished'}
                        </span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <AttendanceLinkBadge link={t.attendanceLink} />
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleTogglePublish(t)}
                            className="p-2 rounded-lg text-slate-600 hover:text-[#061D35] hover:bg-slate-100 cursor-pointer disabled:opacity-50"
                            title={t.isActive ? 'Unpublish' : 'Publish'}
                          >
                            {t.isActive ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4 text-emerald-600" />
                            )}
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => openEdit(t)}
                            className="p-2 rounded-lg text-slate-600 hover:text-[#061D35] hover:bg-slate-100 cursor-pointer disabled:opacity-50"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDelete(t._id, t.name)}
                            className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer disabled:opacity-50"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? 'Edit Teacher Profile' : 'Add New Teacher'}
        maxWidth="2xl"
      >
        <form onSubmit={handleSave} className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
          {modalError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{modalError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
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
                Role / Title *
              </label>
              <input
                required
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Designation
              </label>
              <input
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                placeholder="Defaults to Role if blank"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Qualification
              </label>
              <input
                value={form.qualification}
                onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                placeholder="e.g. M.A. English, BSCS"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Department
              </label>
              <input
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                placeholder="e.g. English Language Department"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Faculty Group
              </label>
              <select
                value={form.facultyGroup}
                onChange={(e) =>
                  setForm({
                    ...form,
                    facultyGroup: e.target.value as TeacherFormState['facultyGroup'],
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="director">Managing Director</option>
                <option value="male">Male Faculty</option>
                <option value="female">Female Faculty</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Department Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as TeacherFormState['category'],
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="english">English</option>
                <option value="computer">Computer / IT</option>
                <option value="special">Special / Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Category Label
              </label>
              <input
                value={form.categoryLabel}
                onChange={(e) => setForm({ ...form, categoryLabel: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Specialties
              </label>
              <input
                value={form.specialties}
                onChange={(e) => setForm({ ...form, specialties: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.displayOrder}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      displayOrder: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Badge #
                </label>
                <input
                  maxLength={10}
                  value={form.number}
                  onChange={(e) => setForm({ ...form, number: e.target.value })}
                  placeholder="01"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Short Bio / Description *
            </label>
            <textarea
              required
              rows={2}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Full Biography
            </label>
            <textarea
              rows={3}
              value={form.fullBiography}
              onChange={(e) => setForm({ ...form, fullBiography: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Upload Portrait (Cloudinary / Storage)
              </label>
              <label className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-slate-300 text-xs text-slate-600 cursor-pointer hover:border-[#F5B83D]">
                <Upload className="w-4 h-4 text-[#D49B28]" />
                <span className="truncate">
                  {file ? file.name : 'Choose image file...'}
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
                Or Image URL / Path
              </label>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="/images/teachers/..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
            />
            <span>Published (visible on public website)</span>
          </label>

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
              <span>{editingId ? 'Save Changes' : 'Create Teacher'}</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
