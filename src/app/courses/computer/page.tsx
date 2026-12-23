import React from 'react';
import type { Metadata } from 'next';
import ComputerCoursesPageMain from '@/components/courses/ComputerCoursesPageMain';
import { SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Computer, IT & Programming Courses | SPNW Educational Palace',
  description:
    'Explore hands-on Computer & IT training including MS Office, CIT, DIT, Graphic Designing, Web Development, Python Programming, and Digital Skills at SPNW Educational Palace in Hayatabad, Peshawar.',
  alternates: {
    canonical: `${SITE_URL}/courses/computer`,
  },
};

export default function ComputerCoursesPage() {
  return <ComputerCoursesPageMain />;
}
