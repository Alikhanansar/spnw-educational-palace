import React from 'react';
import type { Metadata } from 'next';
import TeachersPageMain from '@/components/TeachersPageMain';
import { ensureTeachersSheet } from '@/lib/ensureTeachersSheet';

export const metadata: Metadata = {
  title: 'Our Teachers & Instructors | SPNW Educational Palace',
  description:
    'Meet our visionary Managing Directors and expert teaching team at SPNW Educational Palace in Hayatabad, Peshawar.',
};

export default function TrainersPage() {
  ensureTeachersSheet();
  return <TeachersPageMain />;
}
