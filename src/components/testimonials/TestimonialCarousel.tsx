'use client';

import React, { useState } from 'react';
import { Testimonial } from '@/types/testimonial';
import TestimonialCard from './TestimonialCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((prevIdx) => (prevIdx - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setIndex((prevIdx) => (prevIdx + 1) % testimonials.length);
  };

  const current = testimonials[index];

  return (
    <div className="relative max-w-2xl mx-auto">
      <TestimonialCard testimonial={current} />

      <div className="flex items-center justify-center gap-3 mt-6">
        <button
          onClick={prev}
          aria-label="Previous review"
          className="w-10 h-10 rounded-full border border-slate-300 hover:border-[#061D35] bg-white text-[#061D35] flex items-center justify-center transition-all cursor-pointer shadow-sm"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <span className="text-xs text-slate-500 font-semibold px-2">
          {index + 1} / {testimonials.length}
        </span>

        <button
          onClick={next}
          aria-label="Next review"
          className="w-10 h-10 rounded-full border border-slate-300 hover:border-[#061D35] bg-white text-[#061D35] flex items-center justify-center transition-all cursor-pointer shadow-sm"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
