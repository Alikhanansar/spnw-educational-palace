'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { GraduationCap, Quote, Star } from 'lucide-react';
import { Testimonial } from '@/types/testimonial';
import {
  getInitials,
  isGenuinePortraitUrl,
  isUnoptimizedImageUrl,
} from '@/lib/testimonials';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);
  const validPortrait = isGenuinePortraitUrl(testimonial.image)
    ? testimonial.image
    : '';
  const showInitials = !validPortrait || failedImageSrc === validPortrait;
  const rating = Math.min(5, Math.max(1, Math.round(testimonial.rating || 5)));

  return (
    <article className="h-full min-h-[296px] bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-navy-card hover:shadow-navy-elevated hover:border-[#F5B83D]/60 transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none flex flex-col">
      <figure className="flex flex-col flex-1 h-full m-0">
        {/* Top Row: Rating Stars & Subtle Quote Accent */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <div
            className="inline-flex items-center gap-1.5 bg-[#FFF8E7] border border-[#F5B83D]/35 px-3 py-1.5 rounded-full"
            aria-label={`${rating} out of 5 stars`}
          >
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < rating
                      ? 'fill-[#F5B83D] text-[#D49B28]'
                      : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-bold text-[#061D35] tabular-nums ml-1">
              {rating}.0
            </span>
          </div>

          <div
            className="w-9 h-9 rounded-xl bg-[#F5F8FC] border border-slate-200/80 flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <Quote className="w-4 h-4 text-[#D49B28]" />
          </div>
        </div>

        {/* Review Quote */}
        <blockquote className="font-sans text-[15px] sm:text-base text-slate-700 leading-[1.7] mb-6 flex-1 break-words [overflow-wrap:anywhere]">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>

        {/* Reviewer Info & Course */}
        <figcaption className="pt-5 border-t border-slate-100 mt-auto flex flex-col gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative w-12 h-12 rounded-full overflow-hidden bg-[#061D35] border-2 border-[#F5B83D] shrink-0 shadow-xs flex items-center justify-center">
              {showInitials ? (
                <span
                  aria-hidden="true"
                  className="font-sans text-sm font-bold text-[#F5B83D] tracking-wide select-none"
                >
                  {getInitials(testimonial.name)}
                </span>
              ) : (
                <Image
                  src={validPortrait}
                  alt={`Portrait of ${testimonial.name}`}
                  fill
                  loading="lazy"
                  sizes="48px"
                  unoptimized={isUnoptimizedImageUrl(validPortrait)}
                  className="object-cover"
                  onError={() => setFailedImageSrc(validPortrait)}
                />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-sans font-bold text-[15px] sm:text-base text-[#061D35] leading-snug break-words">
                {testimonial.name}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#647B98] font-medium leading-snug mt-0.5 break-words">
                {testimonial.role || 'Student'}
              </p>
            </div>
          </div>

          {(testimonial.course || testimonial.session) && (
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {testimonial.course && (
                <span className="inline-flex items-start gap-1.5 text-xs font-semibold bg-[#F5F8FC] text-[#061D35] border border-slate-200/90 px-3 py-1 rounded-lg max-w-full leading-snug">
                  <GraduationCap
                    className="w-3.5 h-3.5 text-[#D49B28] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="break-words">{testimonial.course}</span>
                </span>
              )}
              {testimonial.session && (
                <span className="text-[11px] font-semibold text-[#B88318] bg-[#FFF8E7] border border-[#F5B83D]/30 px-2.5 py-1 rounded-lg">
                  {testimonial.session}
                </span>
              )}
            </div>
          )}
        </figcaption>
      </figure>
    </article>
  );
}
