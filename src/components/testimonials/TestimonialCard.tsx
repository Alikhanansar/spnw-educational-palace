'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Testimonial } from '@/types/testimonial';
import { Star, Quote, GraduationCap } from 'lucide-react';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);
  const showInitials = !testimonial.image || failedImageSrc === testimonial.image;
  const rating = Math.min(5, Math.max(1, Math.round(testimonial.rating || 5)));

  return (
    <article className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-navy-card hover:shadow-navy-elevated hover:border-[#F5B83D]/70 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between h-full">
      <div>
        {/* Rating Stars & Quote Icon */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <div
            className="inline-flex items-center gap-1.5 bg-[#FFF8E7] border border-[#F5B83D]/35 px-3 py-1.5 rounded-full"
            aria-label={`${rating} out of 5 stars`}
          >
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < rating
                      ? 'fill-[#F5B83D] text-[#D49B28]'
                      : 'text-slate-300'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-xs font-bold text-[#061D35] ml-1">{rating}.0</span>
          </div>

          <div className="w-10 h-10 rounded-2xl bg-[#F5F8FC] border border-slate-200/80 flex items-center justify-center shrink-0">
            <Quote className="w-5 h-5 text-[#D49B28]" aria-hidden="true" />
          </div>
        </div>

        {/* Quote Text */}
        <blockquote className="text-[15px] sm:text-base text-slate-700 leading-[1.7] mb-7 font-normal">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>
      </div>

      {/* Reviewer Info & Course */}
      <div className="pt-5 border-t border-slate-100 mt-auto flex flex-col gap-3">
        <div className="flex items-center gap-3.5">
          <div className="relative w-14 h-14 rounded-full overflow-hidden bg-[#061D35] border-2 border-[#F5B83D] shrink-0 shadow-sm flex items-center justify-center">
            {showInitials ? (
              <span
                aria-hidden="true"
                className="font-serif text-base font-bold text-[#F5B83D] tracking-wide select-none"
              >
                {getInitials(testimonial.name)}
              </span>
            ) : (
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                fill
                sizes="56px"
                unoptimized={testimonial.image.startsWith('http://localhost')}
                className="object-cover"
                onError={() => setFailedImageSrc(testimonial.image)}
              />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-serif font-bold text-base sm:text-lg tracking-[-0.01em] text-[#061D35] leading-snug">
              {testimonial.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#647B98] font-medium leading-snug mt-0.5">
              {testimonial.role}
            </p>
          </div>
        </div>

        {(testimonial.course || testimonial.session) && (
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {testimonial.course && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#F5F8FC] text-[#061D35] border border-slate-200/90 px-3 py-1 rounded-lg">
                <GraduationCap className="w-3.5 h-3.5 text-[#D49B28] shrink-0" aria-hidden="true" />
                <span>{testimonial.course}</span>
              </span>
            )}
            {testimonial.session && (
              <span className="text-[11px] font-semibold text-[#D49B28] bg-[#FFF8E7] border border-[#F5B83D]/30 px-2.5 py-1 rounded-lg">
                {testimonial.session}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
