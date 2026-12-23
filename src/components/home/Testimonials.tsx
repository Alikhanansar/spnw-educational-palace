'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  Quote,
  Star,
} from 'lucide-react';
import { Testimonial } from '@/types/testimonial';
import { ApiTestimonial, testimonialsService } from '@/services';
import { resolveMediaUrl } from '@/utils';

const MAX_FEATURED_TESTIMONIALS = 3;

const NON_PORTRAIT_PATH_PREFIXES = [
  '/images/courses/',
  '/images/computer-courses/',
  '/images/classrooms/',
];

function isGenuinePortraitUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  return !NON_PORTRAIT_PATH_PREFIXES.some((prefix) => lower.startsWith(prefix));
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function mapFeaturedTestimonial(item: ApiTestimonial): Testimonial {
  const portraitUrl = isGenuinePortraitUrl(item.image)
    ? resolveMediaUrl(item.image, '')
    : '';

  return {
    id: item._id,
    name: item.name,
    role: item.role || 'Student',
    quote: item.quote,
    image: portraitUrl,
    course: item.course,
    rating: item.rating,
    session: item.session,
  };
}

interface EditorialTestimonialCardProps {
  item: Testimonial;
  failedImageIds: Record<string, boolean>;
  onImageError: (id: string) => void;
}

function EditorialTestimonialCard({
  item,
  failedImageIds,
  onImageError,
}: EditorialTestimonialCardProps) {
  const idKey = String(item.id);
  const hasPortrait = Boolean(item.image) && !failedImageIds[idKey];
  const rating = Math.min(5, Math.max(1, Math.round(item.rating || 5)));
  const isUnoptimized =
    item.image.startsWith('http://') ||
    (item.image.startsWith('https://') && !item.image.includes('res.cloudinary.com'));

  return (
    <article className="h-full rounded-2xl bg-[#082746] border border-[#F5B83D]/30 shadow-xl p-6 sm:p-7 flex flex-col">
      <figure className="flex flex-col flex-1 h-full m-0">
        {/* Top Row: Rating & Contained Quote Accent (prevents text overlap) */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#061D35] border border-[#F5B83D]/30"
            aria-label={`${rating} out of 5 stars`}
          >
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < rating ? 'fill-[#F5B83D] text-[#F5B83D]' : 'text-white/25'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-bold text-[#FFC957] tabular-nums ml-1">
              {rating}.0
            </span>
          </div>

          <div
            className="w-9 h-9 rounded-xl bg-[#061D35] border border-white/15 flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <Quote className="w-4 h-4 text-[#F5B83D]" />
          </div>
        </div>

        {/* Semantic Quote */}
        <blockquote className="font-sans text-[15px] sm:text-base text-slate-100 leading-[1.7] mb-6 flex-1">
          &ldquo;{item.quote}&rdquo;
        </blockquote>

        {/* Student Attribution */}
        <figcaption className="pt-5 border-t border-white/15 mt-auto flex items-center gap-3.5">
          <div className="relative w-14 h-14 rounded-full overflow-hidden bg-[#061D35] border-2 border-[#F5B83D] shrink-0 flex items-center justify-center shadow-sm">
            {hasPortrait ? (
              <Image
                src={item.image}
                alt={`Portrait of ${item.name}`}
                fill
                loading="lazy"
                sizes="56px"
                unoptimized={isUnoptimized}
                className="object-cover"
                onError={() => onImageError(idKey)}
              />
            ) : (
              <span
                aria-hidden="true"
                className="font-sans text-sm font-bold text-[#F5B83D] tracking-wide select-none"
              >
                {getInitials(item.name)}
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-sans text-base sm:text-lg font-bold text-white leading-snug truncate">
              {item.name}
            </h3>
            {item.course && (
              <p className="text-xs sm:text-[13px] font-semibold text-[#FFC957] leading-snug mt-0.5 truncate">
                {item.course}
              </p>
            )}
            {item.role && (
              <p className="text-xs text-slate-300 leading-snug mt-0.5 truncate">
                {item.role}
              </p>
            )}
          </div>
        </figcaption>
      </figure>
    </article>
  );
}

export default function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedImageIds, setFailedImageIds] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let isMounted = true;
    let started = false;

    const loadTestimonials = () => {
      if (started) return;
      started = true;
      testimonialsService
        .list({ featured: true })
        .then((apiTestimonials) => {
          if (!isMounted) return;
          const approvedFeatured = (apiTestimonials || [])
            .filter(
              (item) =>
                item.isActive !== false &&
                (!item.status || item.status === 'approved') &&
                item.isFeatured !== false
            )
            .slice(0, MAX_FEATURED_TESTIMONIALS)
            .map(mapFeaturedTestimonial);

          setItems(approvedFeatured);
          setCurrentIndex(0);
        })
        .catch(() => {
          if (!isMounted) return;
          setItems([]);
        })
        .finally(() => {
          if (isMounted) setIsLoading(false);
        });
    };

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      loadTestimonials();
      return () => {
        isMounted = false;
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          loadTestimonials();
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

  const handleImageError = useCallback((id: string) => {
    setFailedImageIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const prev = useCallback(() => {
    setCurrentIndex((prevIdx) =>
      items.length > 0 ? (prevIdx - 1 + items.length) % items.length : 0
    );
  }, [items.length]);

  const next = useCallback(() => {
    setCurrentIndex((prevIdx) =>
      items.length > 0 ? (prevIdx + 1) % items.length : 0
    );
  }, [items.length]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (items.length <= 1) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || items.length <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) {
      next();
    } else if (diff < -45) {
      prev();
    }
    touchStartX.current = null;
  };

  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (items.length <= 1) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  const safeIndex = items.length > 0 ? currentIndex % items.length : 0;

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-16 sm:py-24 bg-[#061D35] text-white font-sans relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B83D]">
                Student Testimonials
              </span>
            </div>

            <h2
              id="testimonials-heading"
              className="font-sans text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-[-0.015em] text-white leading-[1.2]"
            >
              Student Voices &amp;{' '}
              <span className="text-[#F5B83D]">Learning Experiences</span>
            </h2>

            <p className="text-[15px] sm:text-base text-slate-300 mt-3 leading-relaxed">
              Genuine feedback shared by SPNW Educational Palace learners and reviewed by our
              administration.
            </p>
          </div>

          <Link
            href="/testimonials"
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 transition-colors duration-200 motion-reduce:transition-none self-start md:self-auto shrink-0 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061D35] group"
          >
            <span>All Reviews</span>
            <ArrowRight
              className="w-4 h-4 text-[#F5B83D] group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* State 1: Loading Skeleton */}
        {isLoading ? (
          <div
            aria-busy="true"
            aria-label="Loading featured student testimonials"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className="rounded-2xl bg-[#082746] border border-white/10 p-6 sm:p-7 min-h-[260px] flex flex-col justify-between animate-pulse motion-reduce:animate-none"
              >
                <div className="space-y-4">
                  <div className="h-6 w-28 rounded-full bg-white/10" />
                  <div className="space-y-2.5">
                    <div className="h-4 w-full rounded bg-white/10" />
                    <div className="h-4 w-5/6 rounded bg-white/10" />
                    <div className="h-4 w-4/6 rounded bg-white/10" />
                  </div>
                </div>
                <div className="pt-5 border-t border-white/10 flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-full bg-white/10 shrink-0" />
                  <div className="space-y-2 flex-1">
                    <div className="h-4 w-32 rounded bg-white/10" />
                    <div className="h-3 w-24 rounded bg-white/10" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          /* State 2: Empty / Unavailable State (never falls back to old or fake reviews) */
          <div className="max-w-3xl mx-auto rounded-2xl bg-[#082746] border border-[#F5B83D]/30 px-6 py-10 sm:px-10 sm:py-12 text-center shadow-xl">
            <div
              className="w-12 h-12 rounded-2xl bg-[#061D35] border border-[#F5B83D]/40 text-[#F5B83D] flex items-center justify-center mx-auto mb-4"
              aria-hidden="true"
            >
              <MessageSquareQuote className="w-6 h-6" />
            </div>

            <h3 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight">
              Student Experiences Coming Soon
            </h3>

            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto">
              We look forward to sharing genuine experiences from learners at SPNW Educational
              Palace.
            </p>
          </div>
        ) : items.length === 1 ? (
          /* State 3a: Single Featured Testimonial (no unnecessary carousel controls) */
          <div className="max-w-3xl mx-auto">
            <EditorialTestimonialCard
              item={items[0]}
              failedImageIds={failedImageIds}
              onImageError={handleImageError}
            />
          </div>
        ) : (
          /* State 3b: Multiple Featured Testimonials (up to 3) */
          <>
            {/* Desktop & Tablet Balanced Editorial Grid */}
            <div
              className={`hidden md:grid gap-6 lg:gap-8 items-stretch ${
                items.length === 2
                  ? 'max-w-5xl mx-auto md:grid-cols-2'
                  : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className={`h-full ${
                    items.length === 3 && idx === 2
                      ? 'md:col-span-2 md:w-full md:max-w-[calc(50%-0.75rem)] md:mx-auto lg:col-span-1 lg:max-w-none'
                      : ''
                  }`}
                >
                  <EditorialTestimonialCard
                    item={item}
                    failedImageIds={failedImageIds}
                    onImageError={handleImageError}
                  />
                </div>
              ))}
            </div>

            {/* Mobile Accessible Swipe Carousel (zero height jump via stacked grid cells) */}
            <div
              className="md:hidden"
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured student testimonials"
              onKeyDown={handleCarouselKeyDown}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => {
                touchStartX.current = null;
              }}
            >
              <div className="grid grid-cols-1">
                {items.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <div
                      key={item.id}
                      aria-hidden={!isActive}
                      className={`col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none ${
                        isActive
                          ? 'opacity-100 z-10'
                          : 'opacity-0 pointer-events-none select-none'
                      }`}
                    >
                      <EditorialTestimonialCard
                        item={item}
                        failedImageIds={failedImageIds}
                        onImageError={handleImageError}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="sr-only" aria-live="polite" aria-atomic="true">
                Showing testimonial {safeIndex + 1} of {items.length}: {items[safeIndex]?.name}
              </div>

              {/* Mobile Carousel Controls (44x44px touch targets) */}
              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="flex items-center" role="tablist" aria-label="Choose a testimonial">
                  {items.map((item, idx) => {
                    const isActive = idx === safeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View testimonial ${idx + 1} of ${items.length}`}
                        onClick={() => setCurrentIndex(idx)}
                        className="min-w-11 min-h-11 flex items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
                      >
                        <span
                          aria-hidden="true"
                          className={`block rounded-full transition-all duration-200 motion-reduce:transition-none ${
                            isActive ? 'w-6 h-2 bg-[#F5B83D]' : 'w-2.5 h-2.5 bg-white/35'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="w-11 h-11 rounded-full border border-white/30 bg-white/5 hover:border-[#F5B83D] hover:bg-[#F5B83D] text-white hover:text-[#061D35] flex items-center justify-center transition-colors duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="w-11 h-11 rounded-full border border-white/30 bg-white/5 hover:border-[#F5B83D] hover:bg-[#F5B83D] text-white hover:text-[#061D35] flex items-center justify-center transition-colors duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}