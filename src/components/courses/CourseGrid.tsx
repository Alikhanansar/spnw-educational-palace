'use client';

import React from 'react';
import { Course } from '@/types';
import CourseCard from './CourseCard';

interface CourseGridProps {
  courses: Course[];
  onEnroll?: (courseTitle: string) => void;
}

export default function CourseGrid({ courses, onEnroll }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className="py-16 text-center bg-white rounded-3xl border border-slate-200 p-8 max-w-md mx-auto">
        <p className="text-sm font-semibold text-slate-700">No courses found matching this category.</p>
        <p className="text-xs text-slate-500 mt-1">Please try another filter or contact our counseling desk.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} onEnroll={onEnroll} />
      ))}
    </div>
  );
}
