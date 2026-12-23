import React from 'react';
import type { Metadata } from 'next';
import TeachersPageMain from '@/components/TeachersPageMain';
import { SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Our Teachers & Instructors | SPNW Educational Palace',
  description:
    'Meet our visionary Managing Directors and expert teaching team at SPNW Educational Palace in Hayatabad, Peshawar. Dedicated mentors for English language fluency, modern computing, IT skills, and academic excellence.',
  alternates: {
    canonical: `${SITE_URL}/teachers`,
  },
};

export default function TeachersPage() {
  return <TeachersPageMain />;
}
