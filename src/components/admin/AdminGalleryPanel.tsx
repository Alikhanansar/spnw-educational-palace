'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  Upload,
  AlertCircle,
  Eye,
  EyeOff,
  RefreshCw,
  Search,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Star,
  ImageOff,
} from 'lucide-react';
import { ApiGalleryItem, galleryService } from '@/services';
import { resolveMediaUrl } from '@/utils';
import Modal from '@/components/ui/Modal';

interface GalleryFormState {
  title: string;
  caption: string;
  category: 'classrooms' | 'events' | 'students' | 'teachers' | 'campus';
  description: string;
  location: string;
  image: string;
  displayOrder: number;
  isFeatured: boolean;
  isActive: boolean;
}

const emptyGalleryForm: GalleryFormState = {
  title: '',
  caption: '',
  category: 'events',
  description: '',
  location: 'SPNW Educational Palace',
  image: '',
  displayOrder: 0,
  isFeatured: false,
  isActive: true,
};

const CATEGORY_LABELS: Record<GalleryFormState['category'], string> = {
  events: 'Events',
  students: 'Students',
  teachers: 'Faculty',
  campus: 'Campus',
  classrooms: 'Academics',
};

export default function AdminGalleryPanel({ onMutate }: { onMutate?: () => void }) {
  const [items, setItems] = useState<ApiGalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'hidden'>('all');
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<GalleryFormState>(emptyGalleryForm);
  const [files, setFiles] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  const [previewItemId, setPreviewItemId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const previewIndex = previewItemId
    ? items.findIndex((item) => item._id === previewItemId)
    : -1;
  const previewItem = previewIndex >= 0 ? items[previewIndex] : null;

  const closePreview = useCallback(() => {
    setPreviewItemId(null);
  }, []);

  const showPrevPreview = useCallback(() => {
    if (items.length <= 1 || previewIndex < 0) return;
    const prevIdx = (previewIndex - 1 + items.length) % items.length;
    setPreviewItemId(items[prevIdx]._id);
  }, [items, previewIndex]);

  const showNextPreview = useCallback(() => {
    if (items.length <= 1 || previewIndex < 0) return;
    const nextIdx = (previewIndex + 1) % items.length;
    setPreviewItemId(items[nextIdx]._id);
  }, [items, previewIndex]);

  useEffect(() => {
    if (!previewItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePreview();
      if (e.key === 'ArrowLeft') showPrevPreview();
      if (e.key === 'ArrowRight') showNextPreview();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [previewItem, closePreview, showPrevPreview, showNextPreview]);

  const loadGallery = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await galleryService.list({
        includeInactive: true,
        category: categoryFilter,
        isActive:
          statusFilter === 'all' ? undefined : statusFilter === 'published',
        search: search.trim() || undefined,
      });
      setItems(data);
    } catch (err) {
      setItems([]);
      setError(err instanceof Error ? err.message : 'Failed to load gallery items.');
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, statusFilter, search]);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyGalleryForm);
    setFiles([]);
    setModalError(null);
    setIsModalOpen(true);
  };

  const openEdit = (item: ApiGalleryItem) => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      caption: item.caption,
      category: item.category,
      description: item.description,
      location: item.location || 'SPNW Educational Palace',
      image: item.image,
      displayOrder: item.displayOrder ?? 0,
      isFeatured: Boolean(item.isFeatured),
      isActive: item.isActive ?? true,
    });
    setFiles([]);
    setModalError(null);
    setIsModalOpen(true);
  };

  const isMultiUpload = !editingId && files.length > 1;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingId && files.length === 0 && !form.image.trim()) {
      setModalError('Please choose one or more image files to upload, or provide an image URL.');
      return;
    }

    setSaving(true);
    setModalError(null);

    try {
      if (isMultiUpload) {
        const fd = new FormData();
        fd.append('title', form.title.trim());
        fd.append('caption', form.caption.trim());
        fd.append('category', form.category);
        fd.append('categories', JSON.stringify([form.category]));
        fd.append('description', form.description.trim());
        fd.append('location', form.location.trim() || 'SPNW Educational Palace');
        fd.append('displayOrder', String(Math.max(0, Number(form.displayOrder) || 0)));
        fd.append('isFeatured', String(form.isFeatured));
        fd.append('isActive', String(form.isActive));
        for (const selectedFile of files) {
          fd.append('images', selectedFile);
        }
        await galleryService.createBulk(fd);
      } else {
        const fd = new FormData();
        fd.append('title', form.title.trim());
        fd.append('caption', form.caption.trim());
        fd.append('category', form.category);
        fd.append('categories', JSON.stringify([form.category]));
        fd.append('description', form.description.trim());
        fd.append('location', form.location.trim() || 'SPNW Educational Palace');
        fd.append('displayOrder', String(Math.max(0, Number(form.displayOrder) || 0)));
        fd.append('isFeatured', String(form.isFeatured));
        fd.append('isActive', String(form.isActive));
        if (files[0]) {
          fd.append('image', files[0]);
        } else if (form.image.trim()) {
          fd.append('image', form.image.trim());
        }

        if (editingId) {
          await galleryService.update(editingId, fd);
        } else {
          await galleryService.create(fd);
        }
      }

      setIsModalOpen(false);
      await loadGallery();
      onMutate?.();
    } catch (err) {
      setModalError(
        err instanceof Error ? err.message : 'Failed to save gallery item.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (item: ApiGalleryItem) => {
    setBusyId(item._id);
    setError(null);
    try {
      await galleryService.update(item._id, { isActive: !item.isActive });
      await loadGallery();
      onMutate?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to update publish status.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete gallery photo "${title}"?`)) return;
    setBusyId(id);
    setError(null);
    try {
      await galleryService.remove(id);
      if (previewItemId === id) {
        setPreviewItemId(null);
      }
      await loadGallery();
      onMutate?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to delete gallery item.'
      );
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
              placeholder="Search title, caption..."
              className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B83D]"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm w-fit"
          >
            <option value="all">All Categories</option>
            <option value="events">Events &amp; Ceremonies</option>
            <option value="students">Students &amp; Graduates</option>
            <option value="teachers">Faculty &amp; Leadership</option>
            <option value="campus">Campus Life</option>
            <option value="classrooms">Academics &amp; Learning</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'all' | 'published' | 'hidden')
            }
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm w-fit"
          >
            <option value="all">All Visibility</option>
            <option value="published">Published Only</option>
            <option value="hidden">Unpublished Only</option>
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadGallery}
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
            <span>Upload Gallery Photo</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={loadGallery}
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
      ) : !error && items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          No gallery items found in MongoDB yet.
        </div>
      ) : items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch">
          {items.map((item) => {
            const isBusy = busyId === item._id;
            const resolvedSrc = resolveMediaUrl(item.image);
            const imageKey = `${item._id}:${resolvedSrc}`;
            const isImageBroken = Boolean(failedImages[imageKey]);
            return (
              <article
                key={item._id}
                className={`h-full bg-white rounded-2xl border overflow-hidden shadow-xs flex flex-col transition-shadow hover:shadow-md ${
                  item.isActive ? 'border-slate-200' : 'border-slate-300 bg-slate-50/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setPreviewItemId(item._id)}
                  className="relative group w-full h-48 sm:h-52 bg-slate-100 border-b border-slate-100 overflow-hidden flex items-center justify-center p-2.5 shrink-0 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5B83D]"
                  aria-label={`Preview ${item.title}`}
                  title="Click to view larger preview"
                >
                  {isImageBroken ? (
                    <div className="flex flex-col items-center justify-center gap-1.5 text-center px-3 text-slate-500">
                      <ImageOff className="w-7 h-7 text-rose-400" />
                      <span className="text-xs font-semibold text-slate-700">
                        Image file not found
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 break-all line-clamp-2">
                        {item.image || 'Empty path'}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={resolvedSrc}
                      alt={item.title || 'Gallery photo'}
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) =>
                          prev[imageKey] ? prev : { ...prev, [imageKey]: true }
                        )
                      }
                      className="max-w-full max-h-full w-auto h-auto object-contain select-none"
                    />
                  )}
                  <span
                    className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#061D35]/85 text-white text-[11px] font-semibold opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow-xs"
                    aria-hidden="true"
                  >
                    <ZoomIn className="w-3.5 h-3.5 text-[#F5B83D]" />
                    <span>Preview</span>
                  </span>
                </button>

                <div className="p-4 flex-1 flex flex-col min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-2.5 min-h-[24px]">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#061D35] text-[#F5B83D] truncate">
                        {CATEGORY_LABELS[item.category] ?? item.category}
                      </span>
                      {item.isFeatured && (
                        <span
                          className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 shrink-0"
                          title="Featured on Home"
                        >
                          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                          <span>Featured</span>
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-[#061D35]">
                        #{item.displayOrder ?? 0}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.isActive
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-600 text-white'
                        }`}
                      >
                        {item.isActive ? 'Published' : 'Hidden'}
                      </span>
                    </div>
                  </div>

                  <h4
                    className="font-bold text-sm text-[#061D35] truncate"
                    title={item.title}
                  >
                    {item.title || 'Untitled Photo'}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 mb-3 line-clamp-2 min-h-[2.25rem] leading-relaxed">
                    {item.description?.trim() || 'No description provided.'}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-3 mt-auto border-t border-slate-100">
                    <span
                      className="text-[11px] font-semibold text-slate-500 truncate min-w-0"
                      title={item.caption || ''}
                    >
                      {item.caption?.trim() || 'No caption'}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => setPreviewItemId(item._id)}
                        className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-[#061D35] cursor-pointer"
                        title="Preview full image"
                        aria-label={`Preview ${item.title}`}
                      >
                        <ZoomIn className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleTogglePublish(item)}
                        className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer disabled:opacity-50"
                        title={item.isActive ? 'Unpublish' : 'Publish'}
                        aria-label={item.isActive ? `Unpublish ${item.title}` : `Publish ${item.title}`}
                      >
                        {item.isActive ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4 text-emerald-600" />
                        )}
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => openEdit(item)}
                        className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer disabled:opacity-50"
                        title="Edit"
                        aria-label={`Edit ${item.title}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleDelete(item._id, item.title)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer disabled:opacity-50"
                        title="Delete"
                        aria-label={`Delete ${item.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : null}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? 'Edit Gallery Item' : 'Upload Gallery Photos'}
        maxWidth="xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          {modalError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{modalError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Title {isMultiUpload ? '(Optional base title)' : '*'}
              </label>
              <input
                required={!isMultiUpload}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder={isMultiUpload ? 'Leave blank to use filenames' : ''}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Caption Badge {isMultiUpload ? '(Optional)' : '*'}
              </label>
              <input
                required={!isMultiUpload}
                value={form.caption}
                onChange={(e) => setForm({ ...form, caption: e.target.value })}
                placeholder={isMultiUpload ? 'Optional shared badge' : ''}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as GalleryFormState['category'],
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="events">Events &amp; Ceremonies</option>
                <option value="students">Students &amp; Graduates</option>
                <option value="teachers">Faculty &amp; Leadership</option>
                <option value="campus">Campus Life</option>
                <option value="classrooms">Academics &amp; Learning</option>
              </select>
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
                  Location
                </label>
                <input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Description {isMultiUpload ? '(Optional)' : '*'}
            </label>
            <textarea
              required={!isMultiUpload}
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder={isMultiUpload ? 'Optional shared description for all selected photos' : ''}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {editingId ? 'Replace Image (Cloudinary)' : 'Upload Images (1 to 10, Cloudinary)'}
              </label>
              <label className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-slate-300 text-xs text-slate-600 cursor-pointer hover:border-[#F5B83D]">
                <Upload className="w-4 h-4 text-[#D49B28] shrink-0" />
                <span className="truncate">
                  {files.length > 1
                    ? `${files.length} images selected`
                    : files[0]
                    ? files[0].name
                    : editingId
                    ? 'Choose replacement image...'
                    : 'Choose 1 or multiple images...'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple={!editingId}
                  className="hidden"
                  onChange={(e) => {
                    const selected = Array.from(e.target.files || []).slice(0, 10);
                    setFiles(selected);
                  }}
                />
              </label>
              {files.length > 1 && (
                <p className="text-[11px] text-slate-500 mt-1 truncate">
                  {files.map((f) => f.name).join(', ')}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Or Single Image URL / Path
              </label>
              <input
                disabled={isMultiUpload}
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="/images/gallery/..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm disabled:bg-slate-50"
              />
            </div>
          </div>

          <div className="flex items-center gap-5">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
              />
              <span>Featured on Home</span>
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              />
              <span>Published</span>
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
              <span>
                {editingId
                  ? 'Save Changes'
                  : isMultiUpload
                  ? `Upload ${files.length} Photos`
                  : 'Add Photo'}
              </span>
            </button>
          </div>
        </form>
      </Modal>

      {previewItem &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${previewItem.title}`}
            onClick={closePreview}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#061D35]/90 backdrop-blur-sm p-3 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#F5F8FC] border-b border-slate-200 shrink-0">
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#061D35] text-[#F5B83D]">
                    {CATEGORY_LABELS[previewItem.category] ?? previewItem.category}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-white border border-slate-200 text-[#061D35]">
                    #{previewItem.displayOrder ?? 0}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      previewItem.isActive
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-600 text-white'
                    }`}
                  >
                    {previewItem.isActive ? 'Published' : 'Hidden'}
                  </span>
                  {previewItem.isFeatured && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>Featured</span>
                    </span>
                  )}
                  <span className="text-xs font-semibold text-slate-500 ml-1">
                    {previewIndex + 1} of {items.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closePreview}
                  className="p-1.5 rounded-xl text-slate-500 hover:text-[#061D35] hover:bg-slate-200/70 transition-colors cursor-pointer shrink-0"
                  aria-label="Close image preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative flex-1 min-h-[260px] bg-slate-950 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={showPrevPreview}
                    className="absolute left-3 sm:left-5 z-10 p-2.5 rounded-full bg-[#061D35]/75 hover:bg-[#061D35]/95 border border-white/25 shadow-lg text-white transition-colors cursor-pointer"
                    aria-label="Previous gallery image"
                    title="Previous (Left Arrow)"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}

                {failedImages[`${previewItem._id}:${resolveMediaUrl(previewItem.image)}`] ? (
                  <div className="flex flex-col items-center justify-center gap-2 text-center px-6 py-10 text-slate-300">
                    <ImageOff className="w-10 h-10 text-rose-400" />
                    <p className="text-sm font-semibold text-white">
                      Image file not found on server
                    </p>
                    <p className="text-xs font-mono text-slate-400 break-all">
                      {previewItem.image || 'Empty path'}
                    </p>
                  </div>
                ) : (
                  <img
                    src={resolveMediaUrl(previewItem.image)}
                    alt={previewItem.title || 'Gallery photo'}
                    onError={() => {
                      const key = `${previewItem._id}:${resolveMediaUrl(previewItem.image)}`;
                      setFailedImages((prev) =>
                        prev[key] ? prev : { ...prev, [key]: true }
                      );
                    }}
                    className="max-w-full max-h-[64vh] w-auto h-auto object-contain"
                  />
                )}

                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={showNextPreview}
                    className="absolute right-3 sm:right-5 z-10 p-2.5 rounded-full bg-[#061D35]/75 hover:bg-[#061D35]/95 border border-white/25 shadow-lg text-white transition-colors cursor-pointer"
                    aria-label="Next gallery image"
                    title="Next (Right Arrow)"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="px-4 sm:px-6 py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-serif text-base sm:text-lg font-bold text-[#061D35]">
                      {previewItem.title || 'Untitled Photo'}
                    </h3>
                    {previewItem.caption?.trim() && (
                      <span className="text-xs font-semibold text-[#D49B28]">
                        {previewItem.caption}
                      </span>
                    )}
                  </div>
                  {previewItem.description?.trim() && (
                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">
                      {previewItem.description}
                    </p>
                  )}
                  {previewItem.location?.trim() && (
                    <p className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-[#D49B28]" />
                      <span>{previewItem.location}</span>
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const target = previewItem;
                      closePreview();
                      openEdit(target);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-[#061D35] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit Item</span>
                  </button>
                  <button
                    type="button"
                    onClick={closePreview}
                    className="px-4 py-2 rounded-xl bg-[#061D35] hover:bg-[#082746] text-white text-xs font-semibold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
