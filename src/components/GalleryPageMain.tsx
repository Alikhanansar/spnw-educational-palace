'use client';

import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { useAccessibleOverlay } from '@/hooks/useAccessibleOverlay';
import {
  Home,
  ChevronRight,
  Camera,
  X,
  ChevronLeft,
  Sparkles,
  Maximize2
} from 'lucide-react';
import {
  galleryItems as staticGalleryItems,
  galleryFilters,
  galleryHeroImage,
  gallerySecondImage,
  GalleryCategory,
  GalleryItem
} from '@/data/galleryData';
import { galleryService } from '@/services';
import { resolveMediaUrl } from '@/utils';

const normalizeImagePath = (image: string) =>
  image
    .replace(/^https?:\/\/[^/]+/i, '')
    .split(/[?#]/, 1)[0]
    .replace(/%20/gi, ' ')
    .toLowerCase();

const getGalleryImageKey = (image: string) => {
  const imagePath = normalizeImagePath(image);
  if (imagePath === '/images/hero/hero2.jpeg') {
    return normalizeImagePath(galleryHeroImage);
  }
  if (imagePath === '/images/hero/hero3.jpeg') {
    return normalizeImagePath(gallerySecondImage);
  }
  return imagePath;
};

const getGalleryImageSource = (image: string) => {
  const imageKey = getGalleryImageKey(image);
  if (imageKey === normalizeImagePath(galleryHeroImage)) return galleryHeroImage;
  if (imageKey === normalizeImagePath(gallerySecondImage)) return gallerySecondImage;
  return image;
};

const excludedGalleryImage = normalizeImagePath('/images/classrooms/class2.jpeg');
const INITIAL_VISIBLE_COUNT = 12;

export default function GalleryPageMain() {
  const [items, setItems] = useState<GalleryItem[]>(staticGalleryItems);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    let isMounted = true;
    galleryService
      .list()
      .then((apiItems) => {
        if (!isMounted || !apiItems || apiItems.length === 0) return;
        const apiExternalIds = new Set(
          apiItems.map((item) => item.externalId).filter(Boolean)
        );
        const apiGalleryItems = apiItems.map((item) => ({
          id: `api-${item._id}`,
          title: item.title,
          caption: item.caption,
          category: item.category,
          categories: item.categories?.length ? item.categories : [item.category],
          image: getGalleryImageSource(
            resolveMediaUrl(item.image, '/images/gallery/1.jpg')
          ),
          description: item.description,
          location: item.location,
        }));
        const apiImageKeys = new Set(
          apiGalleryItems.map((item) => getGalleryImageKey(item.image))
        );
        const updatedLocalItems = staticGalleryItems.filter(
          (item) =>
            !apiExternalIds.has(item.id) &&
            !apiImageKeys.has(getGalleryImageKey(item.image))
        );
        setItems([...apiGalleryItems, ...updatedLocalItems]);
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  // Filter gallery items based on active category
  const filteredItems = useMemo(() => {
    const categoryItems =
      activeCategory === 'all'
        ? items
        : items.filter((item) => item.categories.includes(activeCategory));
    const usedImages = new Set([getGalleryImageKey(galleryHeroImage)]);

    return categoryItems.filter((item) => {
      const imageKey = getGalleryImageKey(item.image);
      if (imageKey === excludedGalleryImage || usedImages.has(imageKey)) return false;
      usedImages.add(imageKey);
      return true;
    });
  }, [activeCategory, items]);

  const handleCategoryChange = useCallback((category: GalleryCategory) => {
    setActiveCategory(category);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }, []);

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount]
  );

  const remainingCount = Math.max(0, filteredItems.length - visibleItems.length);

  // Open lightbox at specific item index within current filtered list
  const openLightbox = (index: number, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrevImage = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [lightboxIndex, filteredItems.length]);

  const showNextImage = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [lightboxIndex, filteredItems.length]);

  useAccessibleOverlay({
    isOpen: lightboxIndex !== null,
    onClose: closeLightbox,
    containerRef: dialogRef,
    initialFocusRef: closeButtonRef,
    returnFocusRef: lastTriggerRef,
  });

  // Left/Right arrow keyboard navigation while Lightbox is open
  useEffect(() => {
    if (lightboxIndex === null || filteredItems.length <= 1) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrevImage();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNextImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredItems.length, showPrevImage, showNextImage]);

  const currentLightboxItem: GalleryItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-[#F5F8FC] text-[#061D35]">
      {/* =========================================================================
          SECTION 1: HERO SECTION & BREADCRUMB
          ========================================================================= */}
      <section className="relative bg-[#061D35] text-white overflow-hidden pt-6 pb-16 lg:pt-8 lg:pb-20 border-b border-[#082746]">
        {/* Subtle Ambient Background Gradients */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#F5B83D]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-[#082746]/80 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 academy-navy-grid opacity-20 pointer-events-none" />

        {/* Diagonal Gold Accent in bottom-right corner */}
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-gradient-to-tl from-[#F5B83D]/30 via-[#F5B83D]/10 to-transparent rotate-45 pointer-events-none blur-xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs sm:text-sm text-slate-300">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-[#F5B83D] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F5B83D] rounded"
            >
              <Home className="w-4 h-4 text-[#F5B83D]" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#F5B83D] font-medium" aria-current="page">
              Gallery
            </span>
          </nav>

          {/* Hero Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Heading & Description (7 cols) */}
            <div className="lg:col-span-7 flex flex-col space-y-6 text-left items-start">
              {/* Eyebrow Label */}
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-4 bg-[#F5B83D] rounded-full" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#F5B83D]">
                  OUR GALLERY
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.1rem] font-bold tracking-[-0.015em] text-white leading-[1.15]">
                Moments That
                <br />
                <span className="text-[#F5B83D]">Inspire Learning</span>
              </h1>

              {/* Description */}
              <p className="text-[15px] sm:text-lg text-slate-300 max-w-xl leading-[1.65]">
                Explore our gallery and see how SPNW Educational Palace creates a positive, supportive and engaging environment for every learner.
              </p>

              {/* Assurance Tag */}
              <div className="pt-2 flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                <div className="w-8 h-8 rounded-full bg-[#082746] border border-[#F5B83D]/60 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-[#F5B83D]" />
                </div>
                <span>Campus Life • Interactive Classrooms • Academic Milestones</span>
              </div>
            </div>

            {/* Right Column: Hero Educational Photo (5 cols) */}
            <div className="lg:col-span-5 relative w-full">
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#082746] bg-[#041426] group">
                <Image
                  src={galleryHeroImage}
                  alt="SPNW Educational Palace Convocation and Academic Honors"
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061D35]/70 via-transparent to-transparent pointer-events-none" />

                {/* Subtle Bottom Gold Diagonal Accent */}
                <div className="absolute bottom-0 right-0 w-36 h-2 bg-gradient-to-l from-[#F5B83D] to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: GALLERY CATEGORY FILTERS
          ========================================================================= */}
      <section className="pt-10 pb-6 sm:pt-14 sm:pb-8 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap items-center gap-2.5 sm:gap-3"
            role="tablist"
            aria-label="Gallery Category Filters"
          >
            {galleryFilters.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] ${
                    isActive
                      ? 'bg-[#F5B83D] text-[#061D35] shadow-md font-bold'
                      : 'bg-white text-slate-700 border border-slate-300 hover:border-slate-400 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: GALLERY IMAGE GRID (3 COLS DESKTOP, 2 TABLET, 1 MOBILE)
          ========================================================================= */}
      <section className="pb-16 sm:pb-24 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {visibleItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={(e) => openLightbox(index, e.currentTarget)}
                aria-label={`Open photo in lightbox: ${item.title}`}
                className="group relative block w-full text-left aspect-[4/3] rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl border border-slate-200/90 transition-all duration-300 cursor-pointer bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] focus-visible:ring-offset-2"
              >
                {/* Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 400px"
                  className={`object-cover ${item.objectPosition || 'object-center'} group-hover:scale-105 transition-transform duration-500`}
                />

                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#061D35]/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Hover Maximize Icon in Top Right */}
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#061D35]/80 text-[#F5B83D] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity backdrop-blur-sm shadow-md"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>

                {/* Dark Translucent Caption Pill at Bottom Left matching reference */}
                <div className="absolute bottom-3.5 left-3.5 pointer-events-none select-none">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#061D35]/85 backdrop-blur-md text-white text-xs sm:text-[13px] font-medium border border-white/20 shadow-md">
                    <Camera className="w-3.5 h-3.5 text-white shrink-0" aria-hidden="true" />
                    <span>{item.caption}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {remainingCount > 0 && (
            <div className="mt-10 flex flex-col items-center gap-3">
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Showing {visibleItems.length} of {filteredItems.length} photos
              </p>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredItems.length)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#061D35] hover:bg-[#082746] text-[#F5B83D] border border-[#F5B83D]/50 text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] focus-visible:ring-offset-2"
              >
                <span>Load more ({remainingCount})</span>
              </button>
            </div>
          )}

          {filteredItems.length === 0 && (
            <div className="py-16 text-center text-slate-500">
              <Camera className="w-12 h-12 mx-auto text-slate-300 mb-3" />
              <p className="text-base font-semibold text-[#061D35]">No images found in this category.</p>
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className="mt-3 text-xs font-semibold text-[#D4A017] underline cursor-pointer"
              >
                View all images
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          LIGHTBOX MODAL
          ========================================================================= */}
      {currentLightboxItem &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={dialogRef}
            onClick={closeLightbox}
            className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-page-lightbox-title"
            aria-describedby="gallery-page-lightbox-desc"
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer z-20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
              aria-label="Close image lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrevImage();
              }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer z-20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNextImage();
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer z-20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox Content Container */}
            <div
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => {
                if (filteredItems.length <= 1) return;
                touchStartX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null || filteredItems.length <= 1) return;
                const diff = touchStartX.current - e.changedTouches[0].clientX;
                if (diff > 45) showNextImage();
                else if (diff < -45) showPrevImage();
                touchStartX.current = null;
              }}
              onTouchCancel={() => {
                touchStartX.current = null;
              }}
              className="relative max-w-5xl w-full flex flex-col items-center"
            >
              {/* Image Box */}
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[75vh] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-black">
                <Image
                  src={currentLightboxItem.image}
                  alt={currentLightboxItem.title}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-contain"
                />
              </div>

              {/* Bottom Caption Bar */}
              <div className="w-full mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 px-2 text-white">
                <div>
                  <div className="flex items-center gap-2">
                    <Camera className="w-4 h-4 text-[#F5B83D]" />
                    <h3
                      id="gallery-page-lightbox-title"
                      className="font-serif text-lg sm:text-xl font-bold tracking-[-0.01em] leading-snug"
                    >
                      {currentLightboxItem.title}
                    </h3>
                  </div>
                  <p id="gallery-page-lightbox-desc" className="text-xs sm:text-sm text-slate-300 mt-0.5">
                    {currentLightboxItem.description}
                  </p>
                </div>

                <div className="text-xs text-slate-400 font-mono shrink-0">
                  {(lightboxIndex ?? 0) + 1} of {filteredItems.length}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

    </div>
  );
}
