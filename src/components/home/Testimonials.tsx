'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  Quote,
  RefreshCw,
  Star,
} from 'lucide-react';
import { Testimonial } from '@/types/testimonial';
import { testimonialsService } from '@/services';
import {
  getInitials,
  isApprovedTestimonial,
  isGenuinePortraitUrl,
  isUnoptimizedImageUrl,
  mapPublicTestimonial,
} from '@/lib/testimonials';

const MAX_FEATURED_TESTIMONIALS = 3;

type LoadStatus = 'loading' | 'success' | 'error';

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
  const validPortrait = isGenuinePortraitUrl(item.image) ? item.image : '';
  const hasPortrait = Boolean(validPortrait) && !failedImageIds[idKey];
  const rating = Math.min(5, Math.max(1, Math.round(item.rating || 5)));

  return (
    <article className="h-full min-h-[268px] rounded-2xl bg-[#082746] border border-[#F5B83D]/30 shadow-xl p-6 sm:p-7 flex flex-col">
      <figure className="flex flex-col flex-1 h-full m-0">
        {/* Top Row: Rating & Contained Quote Accent */}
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

        {/* Review Quote */}
        <blockquote className="font-sans text-[15px] sm:text-base text-slate-100 leading-[1.7] mb-6 flex-1 break-words [overflow-wrap:anywhere]">
          &ldquo;{item.quote}&rdquo;
        </blockquote>

        {/* Student Attribution */}
        <figcaption className="pt-5 border-t border-white/15 mt-auto flex items-center gap-3.5 min-w-0">
          <div className="relative w-12 h-12 rounded-full overflow-hidden bg-[#061D35] border-2 border-[#F5B83D] shrink-0 flex items-center justify-center shadow-xs">
            {hasPortrait ? (
              <Image
                src={validPortrait}
                alt={`Portrait of ${item.name}`}
                fill
                loading="lazy"
                sizes="48px"
                unoptimized={isUnoptimizedImageUrl(validPortrait)}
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
            <h3 className="font-sans text-base font-bold text-white leading-snug truncate">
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

export function TestimonialsSkeleton({ className = '' }: { className?: string }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading featured student testimonials"
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 ${className}`}
    >
      {[0, 1, 2].map((slot) => (
        <div
          key={slot}
          className={`rounded-2xl bg-[#082746] border border-white/10 p-6 sm:p-7 min-h-[268px] flex-col justify-between animate-pulse motion-reduce:animate-none ${
            slot === 0 ? 'flex' : slot === 1 ? 'hidden md:flex' : 'hidden lg:flex'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="h-7 w-28 rounded-full bg-white/10" />
              <div className="w-9 h-9 rounded-xl bg-white/10" />
            </div>
            <div className="space-y-2.5">
              <div className="h-4 w-full rounded bg-white/10" />
              <div className="h-4 w-5/6 rounded bg-white/10" />
              <div className="h-4 w-4/6 rounded bg-white/10" />
            </div>
          </div>
          <div className="pt-5 border-t border-white/10 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-white/10 shrink-0" />
            <div className="space-y-2 flex-1">
              <div className="h-4 w-32 rounded bg-white/10" />
              <div className="h-3 w-24 rounded bg-white/10" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [reloadKey, setReloadKey] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedImageIds, setFailedImageIds] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const handleRetry = useCallback(() => {
    setStatus('loading');
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    testimonialsService
      .list({ featured: true })
      .then((apiTestimonials) => {
        if (cancelled) return;
        const approvedFeatured = (apiTestimonials || [])
          .filter(
            (item) => isApprovedTestimonial(item) && item.isFeatured !== false
          )
          .slice(0, MAX_FEATURED_TESTIMONIALS)
          .map(mapPublicTestimonial);
        setItems(approvedFeatured);
        setCurrentIndex(0);
        setStatus('success');
      })
      .catch(() => {
        if (cancelled) return;
        setItems([]);
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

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
              Genuine feedback shared by SPNW Educational Palace learners and
              reviewed by our administration.
            </p>
          </div>

          <Link
            href="/testimonials"
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 transition-colors duration-200 motion-reduce:transition-none self-start md:self-auto shrink-0 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061D35] group"
          >
            <span>All Reviews</span>
            <ArrowRight
              className="w-4 h-4 text-[#F5B83D] group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* State 1: Loading Skeleton */}
        {status === 'loading' ? (
          <TestimonialsSkeleton />
        ) : status === 'error' ? (
          /* State 2: Server / Network Error */
          <div
            role="alert"
            className="max-w-2xl mx-auto rounded-2xl bg-[#082746] border border-[#F5B83D]/30 px-6 py-10 sm:px-10 sm:py-12 text-center shadow-xl"
          >
            <div
              className="w-12 h-12 rounded-2xl bg-[#061D35] border border-[#F5B83D]/40 text-[#F5B83D] flex items-center justify-center mx-auto mb-4"
              aria-hidden="true"
            >
              <AlertCircle className="w-6 h-6" />
            </div>

            <h3 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight">
              Reviews Temporarily Unavailable
            </h3>

            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg mx-auto">
              We could not load featured student reviews right now. Please try
              again in a moment.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 rounded-full text-sm font-bold bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] transition-colors duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#082746]"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Try Again</span>
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          /* State 3: Empty State */
          <div className="max-w-2xl mx-auto rounded-2xl bg-[#082746] border border-[#F5B83D]/30 px-6 py-10 sm:px-10 sm:py-12 text-center shadow-xl">
            <div
              className="w-12 h-12 rounded-2xl bg-[#061D35] border border-[#F5B83D]/40 text-[#F5B83D] flex items-center justify-center mx-auto mb-4"
              aria-hidden="true"
            >
              <MessageSquareQuote className="w-6 h-6" />
            </div>

            <h3 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight">
              Student Experiences Coming Soon
            </h3>

            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg mx-auto">
              We look forward to sharing approved, genuine experiences from
              learners at SPNW Educational Palace.
            </p>
          </div>
        ) : items.length === 1 ? (
          /* State 4a: Single Featured Testimonial */
          <div className="max-w-2xl mx-auto">
            <EditorialTestimonialCard
              item={items[0]}
              failedImageIds={failedImageIds}
              onImageError={handleImageError}
            />
          </div>
        ) : (
          /* State 4b: Multiple Featured Testimonials (up to 3) */
          <>
            {/* Desktop & Tablet Equal-Height Grid */}
            <div
              className={`hidden md:grid gap-6 lg:gap-8 items-stretch ${
                items.length === 2
                  ? 'max-w-4xl mx-auto md:grid-cols-2'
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

            {/* Mobile Single-Column Swipe Carousel */}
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
                      className={`col-start-1 row-start-1 transition-opacity duration-200 motion-reduce:transition-none ${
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
                Showing testimonial {safeIndex + 1} of {items.length}:{' '}
                {items[safeIndex]?.name}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <div
                  className="flex items-center"
                  role="tablist"
                  aria-label="Choose a testimonial"
                >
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
                            isActive
                              ? 'w-6 h-2 bg-[#F5B83D]'
                              : 'w-2.5 h-2.5 bg-white/35'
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
