'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Plus,
  Search,
  Pencil,
  KeyRound,
  Power,
  Trash2,
  Loader2,
  Upload,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Download,
  History,
  Copy,
} from 'lucide-react';
import { AttendanceTeacherAdmin } from '@/types';
import { attendanceAdminService } from '@/services';
import Modal from '@/components/ui/Modal';
import { TeacherAvatar } from './AttendanceStatusBadge';

export default function AdminAttendanceTeachersTab({
  onOpenHistory,
  onMutate,
}: {
  onOpenHistory: (teacherId: string) => void;
  onMutate: () => void;
}) {
  const [teachers, setTeachers] = useState<AttendanceTeacherAdmin[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'true' | 'false'>('all');
  const [includeArchived, setIncludeArchived] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [revealedPinInfo, setRevealedPinInfo] = useState<{
    fullName: string;
    facultyId: string;
    pin: string;
  } | null>(null);

  // Add / Edit Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<AttendanceTeacherAdmin | null>(
    null
  );
  const [fullName, setFullName] = useState('');
  const [designation, setDesignation] = useState('English Language Instructor');
  const [pinInput, setPinInput] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  // Reset PIN Modal State
  const [pinModalTeacher, setPinModalTeacher] =
    useState<AttendanceTeacherAdmin | null>(null);
  const [customResetPin, setCustomResetPin] = useState('');
  const [resettingPin, setResettingPin] = useState(false);

  const [busyId, setBusyId] = useState<string | null>(null);

  const loadTeachers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await attendanceAdminService.listTeachers({
        search: search.trim() || undefined,
        isActive: statusFilter,
        includeArchived,
      });
      setTeachers(list);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load attendance teachers.'
      );
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, includeArchived]);

  useEffect(() => {
    loadTeachers();
  }, [loadTeachers]);

  const openCreateModal = () => {
    setEditingTeacher(null);
    setFullName('');
    setDesignation('English Language Instructor');
    setPinInput('');
    setIsActive(true);
    setPhotoFile(null);
    setModalError(null);
    setModalOpen(true);
  };

  const openEditModal = (t: AttendanceTeacherAdmin) => {
    setEditingTeacher(t);
    setFullName(t.fullName);
    setDesignation(t.designation);
    setPinInput('');
    setIsActive(t.isActive);
    setPhotoFile(null);
    setModalError(null);
    setModalOpen(true);
  };

  const handleSaveTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setModalError(null);

    try {
      const formData = new FormData();
      formData.append('fullName', fullName.trim());
      formData.append('designation', designation.trim());
      formData.append('isActive', String(isActive));
      if (photoFile) {
        formData.append('photo', photoFile);
      }

      if (editingTeacher) {
        await attendanceAdminService.updateTeacher(editingTeacher.id, formData);
        setNotice(`Updated profile for ${fullName.trim()}.`);
      } else {
        if (pinInput.trim()) {
          if (!/^\d{4}$/.test(pinInput.trim())) {
            setModalError('Attendance PIN must be exactly 4 digits (or leave blank to auto-generate).');
            setSaving(false);
            return;
          }
          formData.append('pin', pinInput.trim());
        }
        const created = await attendanceAdminService.createTeacher(formData);
        setRevealedPinInfo({
          fullName: created.teacher.fullName,
          facultyId: created.teacher.facultyId,
          pin: created.assignedPin,
        });
        setNotice(
          `Created ${created.teacher.fullName} (${created.teacher.facultyId}). Share the 4-digit PIN securely.`
        );
      }

      setModalOpen(false);
      await loadTeachers();
      onMutate();
    } catch (err) {
      setModalError(err instanceof Error ? err.message : 'Unable to save teacher.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (t: AttendanceTeacherAdmin) => {
    setBusyId(t.id);
    setError(null);
    try {
      await attendanceAdminService.toggleActive(t.id);
      setNotice(`${t.fullName} is now ${t.isActive ? 'Inactive' : 'Active'}.`);
      await loadTeachers();
      onMutate();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle teacher status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (t: AttendanceTeacherAdmin) => {
    const confirmed = window.confirm(
      `Delete ${t.fullName} (${t.facultyId})?\n\nNote: If this teacher has existing attendance records, they will be safely archived instead of permanently deleted so historical records stay intact.`
    );
    if (!confirmed) return;

    setBusyId(t.id);
    setError(null);
    try {
      const res = await attendanceAdminService.deleteTeacher(t.id);
      setNotice(res.message);
      await loadTeachers();
      onMutate();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete teacher.');
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmPinReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinModalTeacher) return;
    if (customResetPin.trim() && !/^\d{4}$/.test(customResetPin.trim())) {
      setError('PIN must be exactly 4 digits, or leave empty to auto-generate.');
      return;
    }

    setResettingPin(true);
    setError(null);
    try {
      const res = await attendanceAdminService.resetPin(
        pinModalTeacher.id,
        customResetPin.trim() || undefined
      );
      setRevealedPinInfo({
        fullName: res.teacher.fullName,
        facultyId: res.teacher.facultyId,
        pin: res.assignedPin,
      });
      setPinModalTeacher(null);
      setCustomResetPin('');
      await loadTeachers();
      onMutate();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reset PIN.');
    } finally {
      setResettingPin(false);
    }
  };

  const handleImportPublic = async () => {
    const ok = window.confirm(
      'Import active English Language teachers from the public website Teachers directory who are not yet registered in Attendance?'
    );
    if (!ok) return;

    setLoading(true);
    setError(null);
    try {
      const imported = await attendanceAdminService.importPublicTeachers();
      if (imported.length === 0) {
        setNotice('All active English faculty from the website directory are already registered.');
      } else {
        setNotice(
          `Imported ${imported.length} teacher(s). Reset or view newly assigned PINs below before sharing.`
        );
        if (imported.length === 1) {
          setRevealedPinInfo({
            fullName: imported[0].teacher.fullName,
            facultyId: imported[0].teacher.facultyId,
            pin: imported[0].assignedPin,
          });
        }
      }
      await loadTeachers();
      onMutate();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to import teachers.');
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {revealedPinInfo && (
        <div className="rounded-2xl border border-[#F5B83D] bg-[#FFFBEB] p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <KeyRound className="w-5 h-5 text-[#D49B28] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-[#061D35]">
                One-Time PIN Assigned for {revealedPinInfo.fullName} ({revealedPinInfo.facultyId})
              </p>
              <p className="text-xs text-slate-700 mt-0.5">
                Please record and share this 4-digit PIN securely. For security, PINs are hashed and cannot be viewed again later.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="px-4 py-1.5 rounded-xl bg-[#061D35] text-[#F5B83D] font-mono text-lg font-bold tracking-[0.35em]">
              {revealedPinInfo.pin}
            </span>
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(revealedPinInfo.pin)}
              className="p-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
              title="Copy PIN"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setRevealedPinInfo(null)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/60 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{notice}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-emerald-700 underline cursor-pointer"
          >
            Close
          </button>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Header & Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#061D35]">
              Attendance Faculty Directory
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              All SPNW teachers teach English. Manage profile photos, auto-generated Faculty IDs, and 4-digit attendance PINs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleImportPublic}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#061D35] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#D49B28]" />
              <span>Import English Faculty</span>
            </button>
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] text-xs font-bold shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Teacher</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, designation, or Faculty ID..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B83D]"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'true' | 'false')}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#F5B83D]"
          >
            <option value="all">All Statuses (Active &amp; Inactive)</option>
            <option value="true">Active Only</option>
            <option value="false">Inactive Only</option>
          </select>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={includeArchived}
              onChange={(e) => setIncludeArchived(e.target.checked)}
              className="rounded border-slate-300 text-[#061D35]"
            />
            <span>Include Archived Teachers</span>
          </label>
        </div>

        {loading ? (
          <div className="py-10 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-[#061D35]" />
          </div>
        ) : teachers.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500 border border-dashed border-slate-200 rounded-xl">
            No attendance teachers found. Click <strong>Add Teacher</strong> or{' '}
            <strong>Import English Faculty</strong> to get started.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-3">Teacher</th>
                  <th className="py-3 px-3">Designation</th>
                  <th className="py-3 px-3">Faculty ID</th>
                  <th className="py-3 px-3">4-Digit PIN</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {teachers.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-3">
                        <TeacherAvatar
                          photoUrl={t.photoUrl}
                          fullName={t.fullName}
                          cropCoordinates={t.cropCoordinates}
                        />
                        <span className="font-bold text-[#061D35]">{t.fullName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-600">{t.designation}</td>
                    <td className="py-3 px-3">
                      <div className="space-y-1">
                        <span className="inline-block px-2.5 py-1 rounded-lg bg-slate-100 text-[#061D35] font-mono text-xs font-bold">
                          {t.facultyId}
                        </span>
                        <div>
                          {t.publicLinkStatus === 'linked' ? (
                            <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Linked
                            </span>
                          ) : t.publicLinkStatus === 'needs_review' ? (
                            <span
                              title={t.publicLinkReason || 'Manual review needed'}
                              className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200"
                            >
                              Review: {t.publicLinkReason || 'Mismatch'}
                            </span>
                          ) : (
                            <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                              Unlinked
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-mono tracking-widest text-slate-500">
                      ••••
                    </td>
                    <td className="py-3 px-3">
                      {t.isArchived ? (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-200 text-slate-700">
                          Archived
                        </span>
                      ) : t.isActive ? (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Active
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenHistory(t.id)}
                          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-[#061D35] cursor-pointer"
                          title="View Attendance History"
                        >
                          <History className="w-4 h-4" />
                        </button>
                        {!t.isArchived && (
                          <>
                            <button
                              type="button"
                              onClick={() => openEditModal(t)}
                              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-[#061D35] cursor-pointer"
                              title="Edit Teacher"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setCustomResetPin('');
                                setPinModalTeacher(t);
                              }}
                              className="p-2 rounded-lg text-amber-700 hover:bg-amber-50 cursor-pointer"
                              title="Reset 4-Digit PIN"
                            >
                              <KeyRound className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              disabled={busyId === t.id}
                              onClick={() => handleToggleActive(t)}
                              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-[#061D35] cursor-pointer disabled:opacity-50"
                              title={t.isActive ? 'Deactivate Teacher' : 'Activate Teacher'}
                            >
                              <Power className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              disabled={busyId === t.id}
                              onClick={() => handleDelete(t)}
                              className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer disabled:opacity-50"
                              title="Delete or Archive Teacher"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Teacher Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          editingTeacher
            ? `Edit Teacher — ${editingTeacher.facultyId}`
            : 'Add New Attendance Teacher'
        }
        maxWidth="md"
      >
        <form onSubmit={handleSaveTeacher} className="space-y-4">
          {modalError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
              {modalError}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#061D35] mb-1.5">
              Profile Photograph
            </label>
            <div className="flex items-center gap-4">
              <TeacherAvatar
                photoUrl={
                  photoFile
                    ? URL.createObjectURL(photoFile)
                    : editingTeacher?.photoUrl
                }
                fullName={fullName || 'SPNW'}
                size="lg"
                cropCoordinates={photoFile ? undefined : editingTeacher?.cropCoordinates}
              />
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#061D35] cursor-pointer">
                <Upload className="w-4 h-4 text-[#D49B28]" />
                <span>{photoFile ? photoFile.name : 'Upload Photo (JPG/PNG/WEBP)'}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  className="hidden"
                  onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#061D35] mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={100}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Nasr Ullah"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B83D]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#061D35] mb-1">
              Designation *
            </label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={120}
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              placeholder="e.g., Senior English Instructor"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B83D]"
            />
          </div>

          {!editingTeacher && (
            <div>
              <label className="block text-xs font-bold text-[#061D35] mb-1">
                4-Digit Attendance PIN (Optional — Auto-generated if left blank)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  value={pinInput}
                  onChange={(e) =>
                    setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))
                  }
                  placeholder="Leave blank to auto-generate unique PIN"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-[#F5B83D]"
                />
                <span className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-amber-50 text-amber-800 text-[11px] font-bold shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Unique</span>
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Faculty ID (e.g. SPNW-F01) is generated automatically. No email or password is created.
              </p>
            </div>
          )}

          <label className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#061D35] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="rounded border-slate-300"
            />
            <span>Active in Public Attendance Portal</span>
          </label>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#061D35] hover:bg-[#082746] text-[#F5B83D] text-xs font-bold cursor-pointer disabled:opacity-60"
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{editingTeacher ? 'Save Changes' : 'Create Teacher'}</span>
            </button>
          </div>
        </form>
      </Modal>

      {/* Reset PIN Modal */}
      <Modal
        isOpen={Boolean(pinModalTeacher)}
        onClose={() => setPinModalTeacher(null)}
        title={`Reset 4-Digit PIN — ${pinModalTeacher?.fullName || ''}`}
        maxWidth="sm"
      >
        <form onSubmit={handleConfirmPinReset} className="space-y-4">
          <p className="text-xs text-slate-600">
            Enter a specific unique 4-digit PIN or leave the field blank to automatically generate a secure, unused 4-digit PIN.
          </p>
          <input
            type="text"
            inputMode="numeric"
            maxLength={4}
            value={customResetPin}
            onChange={(e) =>
              setCustomResetPin(e.target.value.replace(/\D/g, '').slice(0, 4))
            }
            placeholder="4 digits (or blank to auto-generate)"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-[#F5B83D]"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setPinModalTeacher(null)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={resettingPin}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#061D35] text-[#F5B83D] text-xs font-bold cursor-pointer disabled:opacity-60"
            >
              {resettingPin && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Reset PIN</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
