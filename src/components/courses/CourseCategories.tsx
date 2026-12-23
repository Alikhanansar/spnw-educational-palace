'use client';

import React from 'react';
import { BookOpen, Laptop, GraduationCap, PenTool } from 'lucide-react';
import { cn } from '@/lib/utils';

export type CourseCategoryType = 'all' | 'english' | 'computer' | 'academic' | 'calligraphy';

interface CourseCategoriesProps {
  activeCategory: CourseCategoryType;
  onSelectCategory: (category: CourseCategoryType) => void;
}

const categories = [
  { id: 'all' as const, label: 'All Courses', icon: GraduationCap },
  { id: 'english' as const, label: 'English Language', icon: BookOpen },
  { id: 'computer' as const, label: 'Computer & IT', icon: Laptop },
  { id: 'academic' as const, label: 'Academic & Entry Tests', icon: GraduationCap },
  { id: 'calligraphy' as const, label: 'Handwriting & Calligraphy', icon: PenTool },
];

export default function CourseCategories({
  activeCategory,
  onSelectCategory,
}: CourseCategoriesProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 justify-center sm:justify-start">
      {categories.map((cat) => {
        const Icon = cat.icon;
        const isActive = activeCategory === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={cn(
              'inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer',
              isActive
                ? 'bg-[#061D35] text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            )}
          >
            <Icon
              className={cn(
                'w-4 h-4',
                isActive ? 'text-[#F5B83D]' : 'text-slate-400'
              )}
            />
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}
