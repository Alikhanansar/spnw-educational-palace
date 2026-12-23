import React from 'react';
import type { Metadata } from 'next';
import CoursesPageMain from '@/components/CoursesPageMain';
import { SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Our Courses | English Language, Computer & Tuition Classes',
  description:
    'Explore English Language, Computer, and Tuition Classes at SPNW Educational Palace in Hayatabad, Peshawar. Build skills, achieve your goals, and create a brighter future.',
  alternates: {
    canonical: `${SITE_URL}/courses`,
  },
};

export default function CoursesPage() {
  return <CoursesPageMain />;
}
