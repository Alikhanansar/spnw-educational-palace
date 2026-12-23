'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useAccessibleOverlay } from '@/hooks/useAccessibleOverlay';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  ImageOff,
  Images,
  MapPin,
  X,
} from 'lucide-react';
import { GalleryItem, homepageGalleryItems } from '@/data/galleryData';
import { galleryService } from '@/services';
import { resolveMediaUrl } from '@/utils';

const MAX_HOMEPAGE_PHOTOS = 6;

const CATEGORY_DISPLAY_LABELS: Record<string, string> = {
  classrooms: 'Classroom Learning',
  campus: 'Campus Life',
  events: 'Convocation & Events',
  students: 'Student Achievements',
  teachers: 'Faculty & Mentorship',
};

const KNOWN_OBJECT_POSITIONS: Record<string, string> = Object.fromEntries(
  homepageGalleryItems
    .filter((item) => item.objectPosition)
    .map((item) => [item.image, item.objectPosition as string])
);

const HOME_GALLERY_IMAGE_MAP: Record<string, string> = {
  '/images/gallery/25.jpeg': '/images/home/gallery-classroom.webp',
  '/images/computer-courses/ms-word.webp': '/images/home/gallery-lab.webp',
  '/images/hero/hero1.jpeg': '/images/home/gallery-convocation.webp',
  '/images/gallery/17.jpg': '/images/home/gallery-award.webp',
  '/images/gallery/26.jpeg': '/images/home/gallery-achievements.webp',
  '/images/gallery/class result.jpeg': '/images/home/gallery-result.webp',
};

function resolveHomeGalleryImage(src: string): string {
  let normalized = src;
  try {
    normalized = decodeURI(src);
  } catch {
    // keep raw
  }
  return HOME_GALLERY_IMAGE_MAP[normalized] || src;
}

function safeImageSrc(src: string): string {
  try {
    return encodeURI(decodeURI(src));
  } catch {
    return encodeURI(src);
  }
}

function resolveObjectPosition(imagePath: string, fallbackPosition?: string): string {
  if (fallbackPosition) return fallbackPosition;
  let normalized = imagePath;
  try {
    normalized = decodeURI(imagePath);
  } catch {
    // keep raw path
  }
  if (KNOWN_OBJECT_POSITIONS[normalized]) return KNOWN_OBJECT_POSITIONS[normalized];
  if (normalized.startsWith('/images/gallery/')) return 'object-[center_22%]';
  return 'object-center';
}

function isUnoptimizedImage(src: string): boolean {
  return (
    src.startsWith('http://') ||
    (src.startsWith('https://') && !src.includes('res.cloudinary.com'))
  );
}

interface HomeGalleryLightboxProps {
  items: GalleryItem[];
  selectedIndex: number | null;
  failedImages: Record<string, boolean>;
  onImageError: (key: string) => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

function HomeGalleryLightbox({
  items,
  selectedIndex,
  failedImages,
  onImageError,
  onClose,
  onPrev,
  onNext,
  returnFocusRef,
}: HomeGalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const isOpen = selectedIndex !== null && items[selectedIndex] !== undefined;
  const item = isOpen && selectedIndex !== null ? items[selectedIndex] : null;

  useAccessibleOverlay({
    isOpen,
    onClose,
    containerRef: dialogRef,
    initialFocusRef: closeButtonRef,
    returnFocusRef,
  });

  useEffect(() => {
    if (!isOpen || items.length <= 1) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, items.length, onPrev, onNext]);

  if (!isOpen || !item || selectedIndex === null || typeof document === 'undefined') {
    return null;
  }

  const imageKey = `${item.id}:${item.image}`;
  const isImageBroken = Boolean(failedImages[imageKey]);

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-gallery-lightbox-title"
      aria-describedby="home-gallery-lightbox-desc"
      onClick={onClose}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#061D35]/92 backdrop-blur-sm p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          if (items.length <= 1) return;
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || items.length <= 1) return;
          const diff = touchStartX.current - e.changedTouches[0].clientX;
          if (diff > 45) onNext();
          else if (diff < -45) onPrev();
          touchStartX.current = null;
        }}
        onTouchCancel={() => {
          touchStartX.current = null;
        }}
        className="relative w-full max-w-5xl max-h-[92vh] rounded-2xl bg-[#082746] border border-[#F5B83D]/35 shadow-2xl overflow-hidden flex flex-col font-sans text-white"
      >
        {/* Top Lightbox Header Bar */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#061D35] border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#F5B83D] text-[#061D35] shrink-0">
              {item.caption || CATEGORY_DISPLAY_LABELS[item.category] || 'SPNW Gallery'}
            </span>
            <span className="text-xs font-semibold text-slate-300 tabular-nums shrink-0">
              {selectedIndex + 1} of {items.length}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#F5B83D] text-white hover:text-[#061D35] flex items-center justify-center transition-colors duration-200 motion-reduce:transition-none cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Full-Frame Image Stage */}
        <div className="relative flex-1 min-h-[240px] sm:min-h-[380px] bg-[#041426] flex items-center justify-center p-3 sm:p-6 overflow-hidden">
          {items.length > 1 && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous image"
              className="absolute left-2.5 sm:left-4 z-10 w-11 h-11 rounded-full bg-[#061D35]/85 hover:bg-[#F5B83D] text-white hover:text-[#061D35] border border-white/25 flex items-center justify-center shadow-lg transition-colors duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
          )}

          {isImageBroken ? (
            <div className="flex flex-col items-center justify-center gap-2 text-center px-6 py-12 text-slate-300">
              <ImageOff className="w-10 h-10 text-[#F5B83D]" aria-hidden="true" />
              <p className="text-sm font-semibold text-white">Preview image unavailable</p>
              <p className="text-xs text-slate-300 max-w-md">{item.title}</p>
            </div>
          ) : (
            <div className="relative w-full h-[52vh] sm:h-[60vh] max-h-[580px]">
              <Image
                src={safeImageSrc(item.image)}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 95vw, 960px"
                unoptimized={isUnoptimizedImage(item.image)}
                className="object-contain"
                onError={() => onImageError(imageKey)}
              />
            </div>
          )}

          {items.length > 1 && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next image"
              className="absolute right-2.5 sm:right-4 z-10 w-11 h-11 rounded-full bg-[#061D35]/85 hover:bg-[#F5B83D] text-white hover:text-[#061D35] border border-white/25 flex items-center justify-center shadow-lg transition-colors duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Lightbox Editorial Caption Footer */}
        <div className="px-4 sm:px-6 py-4 bg-[#061D35] border-t border-white/10 shrink-0">
          <h3
            id="home-gallery-lightbox-title"
            className="font-sans text-base sm:text-lg font-bold text-white leading-snug"
          >
            {item.title}
          </h3>
          <p
            id="home-gallery-lightbox-desc"
            className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed"
          >
            {item.description}
          </p>
          {item.location && (
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#FFC957]">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{item.location}</span>
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function GalleryPreview() {
  const [previewItems, setPreviewItems] = useState<GalleryItem[]>([]);
  const [status, setStatus] = useState<'loading' | 'live' | 'empty' | 'fallback'>('loading');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let isMounted = true;
    let started = false;

    const loadGallery = () => {
      if (started) return;
      started = true;
      galleryService
        .list({ featured: true, limit: MAX_HOMEPAGE_PHOTOS })
        .then((apiItems) => {
          if (!isMounted) return;
          const activeFeatured = (apiItems || [])
            .filter((item) => item.isActive !== false && item.isFeatured !== false)
            .slice(0, MAX_HOMEPAGE_PHOTOS)
            .map((item) => {
              const resolvedImage = resolveMediaUrl(item.image, '');
              return {
                id: item.externalId || item._id,
                title: item.title,
                caption: item.caption,
                category: item.category,
                categories: item.categories?.length ? item.categories : [item.category],
                image: resolveHomeGalleryImage(resolvedImage),
                description: item.description,
                location: item.location,
                objectPosition: resolveObjectPosition(resolvedImage),
              };
            })
            .filter((item) => Boolean(item.image));

          if (activeFeatured.length === 0) {
            setPreviewItems([]);
            setStatus('empty');
            return;
          }

          setPreviewItems(activeFeatured);
          setStatus('live');
        })
        .catch(() => {
          if (!isMounted) return;
          setPreviewItems(
            homepageGalleryItems.slice(0, MAX_HOMEPAGE_PHOTOS).map((item) => ({
              ...item,
              image: resolveHomeGalleryImage(item.image),
            }))
          );
          setStatus('fallback');
        });
    };

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      loadGallery();
      return () => {
        isMounted = false;
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          loadGallery();
        }
      },
      { rootMargin: '500px 0px' }
    );
    observer.observe(el);

    return () => {
      isMounted = false;
      observer.disconnect();
    };
  }, []);

  const handleImageError = useCallback((key: string) => {
    setFailedImages((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  }, []);

  const openLightbox = (index: number, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setSelectedIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null || previewItems.length === 0
        ? null
        : (prev - 1 + previewItems.length) % previewItems.length
    );
  }, [previewItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null || previewItems.length === 0 ? null : (prev + 1) % previewItems.length
    );
  }, [previewItems.length]);

  const gridColsClass =
    previewItems.length === 1
      ? 'max-w-xl mx-auto grid-cols-1'
      : previewItems.length === 2
      ? 'max-w-4xl mx-auto grid-cols-1 sm:grid-cols-2'
      : previewItems.length === 4
      ? 'max-w-5xl mx-auto grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      ref={sectionRef}
      id="gallery-preview"
      className="py-16 sm:py-24 bg-[#FFFFFF] text-[#061D35] font-sans"
      aria-labelledby="gallery-preview-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8F5E06]">
                CAMPUS LIFE &bull; SPNW GALLERY
              </span>
            </div>

            <h2
              id="gallery-preview-heading"
              className="font-sans text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-[-0.015em] text-[#061D35] leading-[1.18]"
            >
              Moments That Inspire
            </h2>

            <p className="mt-3 text-[15px] sm:text-base text-[#475569] leading-[1.7]">
              Authentic glimpses of learning, achievements, celebrations, and life at SPNW
              Educational Palace.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 rounded-full text-sm font-semibold text-[#061D35] bg-white border border-slate-300 hover:border-[#061D35] hover:bg-[#F5F8FC] transition-colors duration-200 motion-reduce:transition-none shadow-xs shrink-0 whitespace-nowrap self-start md:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E06] focus-visible:ring-offset-2 group"
          >
            <span>View Full Gallery</span>
            <ArrowRight
              className="w-4 h-4 text-[#061D35] group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Loading Skeleton */}
        {status === 'loading' ? (
          <div
            aria-busy="true"
            aria-label="Loading featured gallery photos"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {Array.from({ length: MAX_HOMEPAGE_PHOTOS }).map((_, slot) => (
              <div
                key={slot}
                className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden animate-pulse motion-reduce:animate-none"
              >
                <div className="w-full aspect-[4/3] bg-slate-100" />
                <div className="p-5 space-y-2.5">
                  <div className="h-3 w-24 rounded bg-slate-100" />
                  <div className="h-4 w-3/4 rounded bg-slate-100" />
                  <div className="h-3 w-full rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        ) : status === 'empty' || previewItems.length === 0 ? (
          /* Empty State when API succeeds with 0 featured items */
          <div className="max-w-3xl mx-auto rounded-2xl bg-[#F5F8FC] border border-slate-200/90 px-6 py-10 sm:px-10 sm:py-12 text-center">
            <div
              className="w-12 h-12 rounded-2xl bg-[#061D35] text-[#F5B83D] flex items-center justify-center mx-auto mb-4"
              aria-hidden="true"
            >
              <Images className="w-6 h-6" />
            </div>
            <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#061D35]">
              Featured Campus Photos Coming Soon
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl mx-auto">
              No featured gallery photos are currently selected. Visit our full gallery to explore
              SPNW Educational Palace classrooms, events, and student milestones.
            </p>
            <div className="mt-6">
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 rounded-full bg-[#061D35] hover:bg-[#082746] text-white text-sm font-semibold transition-colors duration-200 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E06] focus-visible:ring-offset-2"
              >
                <span>Explore Full Gallery</span>
                <ArrowRight className="w-4 h-4 text-[#F5B83D]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          /* Six-Card Editorial Gallery Grid */
          <div className={`grid ${gridColsClass} gap-6 lg:gap-8 items-stretch`}>
            {previewItems.map((item, idx) => {
              const imageKey = `${item.id}:${item.image}`;
              const isImageBroken = Boolean(failedImages[imageKey]);
              const objectPosition = resolveObjectPosition(item.image, item.objectPosition);

              return (
                <article key={item.id} className="h-full">
                  <button
                    type="button"
                    onClick={(e) => openLightbox(idx, e.currentTarget)}
                    aria-label={`Open photo preview: ${item.title}`}
                    className="group w-full h-full flex flex-col text-left rounded-2xl bg-white border border-slate-200/90 shadow-[0_8px_24px_rgba(6,29,53,0.06)] hover:shadow-[0_16px_36px_rgba(6,29,53,0.12)] hover:border-[#F5B83D]/80 transition-all duration-300 motion-reduce:transition-none overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E06] focus-visible:ring-offset-2"
                  >
                    {/* Landscape 4:3 Photograph Frame */}
                    <div className="relative w-full aspect-[4/3] bg-[#F5F8FC] overflow-hidden shrink-0">
                      {isImageBroken ? (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center text-[#475569]">
                          <ImageOff className="w-8 h-8 text-[#8F5E06]" aria-hidden="true" />
                          <span className="text-xs font-semibold">Image preview unavailable</span>
                        </div>
                      ) : (
                        <Image
                          src={safeImageSrc(item.image)}
                          alt={`${item.title} — ${item.caption}`}
                          fill
                          loading="lazy"
                          sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 36px), 384px"
                          unoptimized={isUnoptimizedImage(item.image)}
                          className={`object-cover ${objectPosition} group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 transition-transform duration-500 ease-out`}
                          onError={() => handleImageError(imageKey)}
                        />
                      )}

                      {/* Genuine Lightbox Expand Affordance */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#061D35]/80 text-[#F5B83D] border border-white/20 shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-200 motion-reduce:transition-none"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>

                    {/* Always-Accessible Editorial Caption Footer */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8F5E06]">
                        {item.caption || CATEGORY_DISPLAY_LABELS[item.category] || 'SPNW Gallery'}
                      </span>

                      <h3 className="mt-1.5 font-sans text-base sm:text-[17px] font-bold text-[#061D35] leading-snug line-clamp-1">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-xs sm:text-[13px] text-[#475569] leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <HomeGalleryLightbox
        items={previewItems}
        selectedIndex={selectedIndex}
        failedImages={failedImages}
        onImageError={handleImageError}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
        returnFocusRef={lastTriggerRef}
      />
    </section>
  );
}