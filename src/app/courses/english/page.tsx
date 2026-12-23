import React from 'react';
import type { Metadata } from 'next';
import EnglishCoursesPageMain from '@/components/courses/EnglishCoursesPageMain';
import { SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'English Language & Exam Preparation Courses | SPNW Educational Palace',
  description:
    'Explore English Language programmes from beginner foundation to C2 proficiency, plus IELTS, PTE, Duolingo, and TOEFL exam preparation at SPNW Educational Palace in Hayatabad, Peshawar.',
  alternates: {
    canonical: `${SITE_URL}/courses/english`,
  },
};

export default function EnglishCoursesPage() {
  return <EnglishCoursesPageMain />;
}
