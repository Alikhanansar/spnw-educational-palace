'use client';

import React from 'react';
import { GalleryCategory, galleryFilters } from '@/data/galleryData';
import { cn } from '@/lib/utils';

interface GalleryFiltersProps {
  activeCategory: GalleryCategory;
  onSelectCategory: (category: GalleryCategory) => void;
}

export default function GalleryFilters({
  activeCategory,
  onSelectCategory,
}: GalleryFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {galleryFilters.map((tab) => {
        const isActive = activeCategory === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onSelectCategory(tab.id)}
            className={cn(
              'px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer',
              isActive
                ? 'bg-[#061D35] text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            )}
          >
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
