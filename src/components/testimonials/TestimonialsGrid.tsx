'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  MessageSquareQuote,
  RefreshCw,
} from 'lucide-react';
import { Testimonial } from '@/types/testimonial';
import { testimonialsService } from '@/services';
import {
  isApprovedTestimonial,
  mapPublicTestimonial,
} from '@/lib/testimonials';
import TestimonialCard from './TestimonialCard';
import WriteReviewButton from './WriteReviewButton';

type LoadStatus = 'loading' | 'success' | 'error';

function TestimonialSkeletonCard({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-full min-h-[296px] bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-navy-card flex flex-col animate-pulse motion-reduce:animate-none ${className}`}
    >
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="h-7 w-28 rounded-full bg-slate-200/80" />
        <div className="w-9 h-9 rounded-xl bg-slate-100 shrink-0" />
      </div>

      <div className="space-y-2.5 flex-1 mb-6">
        <div className="h-4 w-full rounded bg-slate-200/80" />
        <div className="h-4 w-11/12 rounded bg-slate-200/80" />
        <div className="h-4 w-4/5 rounded bg-slate-200/70" />
      </div>

      <div className="pt-5 border-t border-slate-100 mt-auto space-y-3">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-slate-200/90 shrink-0" />
          <div className="space-y-2 flex-1">
            <div className="h-4 w-32 rounded bg-slate-200/85" />
            <div className="h-3 w-20 rounded bg-slate-100" />
          </div>
        </div>
        <div className="h-6 w-40 rounded-lg bg-slate-100" />
      </div>
    </div>
  );
}

export default function TestimonialsGrid() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [reloadKey, setReloadKey] = useState(0);

  const handleRetry = useCallback(() => {
    setStatus('loading');
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    testimonialsService
      .list()
      .then((apiItems) => {
        if (cancelled) return;
        const approvedItems = (apiItems || [])
          .filter(isApprovedTestimonial)
          .map(mapPublicTestimonial);
        setItems(approvedItems);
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

  const gridClassName =
    items.length === 1
      ? 'grid grid-cols-1 max-w-lg mx-auto gap-6 items-stretch'
      : items.length === 2
      ? 'grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 lg:gap-8 items-stretch'
      : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch';

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Section Heading & Live Count (reserved height prevents layout shift) */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#D49B28]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B88318]">
              Student Reviews
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#061D35] leading-tight">
            Approved Voices from SPNW
          </h2>
        </div>

        <div className="min-h-8 flex items-center" aria-live="polite">
          {status === 'loading' ? (
            <div
              aria-hidden="true"
              className="h-7 w-40 rounded-full bg-slate-200/80 animate-pulse motion-reduce:animate-none"
            />
          ) : status === 'success' && items.length > 0 ? (
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 text-[#061D35] shadow-xs tabular-nums">
              {items.length} approved {items.length === 1 ? 'review' : 'reviews'}
            </span>
          ) : null}
        </div>
      </div>

      {/* State 1: Loading Skeleton */}
      {status === 'loading' && (
        <div
          aria-busy="true"
          aria-label="Loading approved student reviews"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
        >
          <TestimonialSkeletonCard />
          <TestimonialSkeletonCard />
          <TestimonialSkeletonCard className="hidden lg:flex" />
        </div>
      )}

      {/* State 2: Server / Network Error */}
      {status === 'error' && (
        <div
          role="alert"
          className="max-w-xl mx-auto rounded-2xl bg-white border border-slate-200/90 shadow-navy-card px-6 py-10 sm:px-10 sm:py-12 text-center"
        >
          <div
            className="w-12 h-12 rounded-2xl bg-[#FFF8E7] border border-[#F5B83D]/40 text-[#B88318] flex items-center justify-center mx-auto mb-4"
            aria-hidden="true"
          >
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="font-sans text-xl font-bold text-[#061D35] tracking-tight">
            Reviews Temporarily Unavailable
          </h3>
          <p className="mt-2.5 text-sm sm:text-[15px] text-[#647B98] leading-relaxed">
            We could not load student reviews right now. Please try again in a
            moment.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 rounded-full text-sm font-bold bg-[#061D35] hover:bg-[#082746] text-white transition-colors duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] focus-visible:ring-offset-2"
            >
              <RefreshCw className="w-4 h-4 text-[#F5B83D]" aria-hidden="true" />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      )}

      {/* State 3: Empty (no approved reviews) */}
      {status === 'success' && items.length === 0 && (
        <div className="max-w-xl mx-auto rounded-2xl bg-white border border-slate-200/90 shadow-navy-card px-6 py-10 sm:px-10 sm:py-12 text-center">
          <div
            className="w-12 h-12 rounded-2xl bg-[#F5F8FC] border border-[#F5B83D]/40 text-[#D49B28] flex items-center justify-center mx-auto mb-4"
            aria-hidden="true"
          >
            <MessageSquareQuote className="w-6 h-6" />
          </div>
          <h3 className="font-sans text-xl font-bold text-[#061D35] tracking-tight">
            No Approved Reviews Yet
          </h3>
          <p className="mt-2.5 text-sm sm:text-[15px] text-[#647B98] leading-relaxed">
            There are no published student reviews to display at the moment. If
            you have studied at SPNW Educational Palace, we would be grateful to
            hear your honest feedback.
          </p>
          <div className="mt-6">
            <WriteReviewButton />
          </div>
        </div>
      )}

      {/* State 4: Approved Reviews Grid */}
      {status === 'success' && items.length > 0 && (
        <div className={gridClassName}>
          {items.map((item) => (
            <TestimonialCard key={item.id} testimonial={item} />
          ))}
        </div>
      )}
    </div>
  );
}
