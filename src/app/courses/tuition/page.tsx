import React from 'react';
import type { Metadata } from 'next';
import TuitionCoursesPageMain from '@/components/courses/TuitionCoursesPageMain';
import { SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Tuition Classes & Academic Support | SPNW Educational Palace',
  description:
    'Personalized concept-based Tuition Classes for school subjects, exam preparation, homework help, and handwriting & calligraphy training at SPNW Educational Palace in Hayatabad, Peshawar.',
  alternates: {
    canonical: `${SITE_URL}/courses/tuition`,
  },
};

export default function TuitionCoursesPage() {
  return <TuitionCoursesPageMain />;
}
