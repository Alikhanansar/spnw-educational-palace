import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import GalleryPageMain from '@/components/GalleryPageMain';
import { galleryHeroImage } from '@/data/galleryData';
import { SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Gallery | SPNW Educational Palace - Hayatabad, Peshawar',
  description:
    'Explore campus life, modern computer labs, interactive classroom sessions, certificate distribution ceremonies, and student milestones at SPNW Educational Palace in Hayatabad, Peshawar.',
  alternates: {
    canonical: `${SITE_URL}/gallery`,
  },
  openGraph: {
    title: 'Campus & Academy Gallery | SPNW Educational Palace',
    description:
      'Moments that inspire learning: take a visual tour of our modern educational facilities, library, study spaces, and events.',
    url: `${SITE_URL}/gallery`,
    images: [galleryHeroImage],
  },
};

export default function GalleryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#061D35] flex items-center justify-center text-[#F5B83D]">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-[#F5B83D] border-t-transparent rounded-full animate-spin" />
            <span className="text-sm font-semibold tracking-wider uppercase">
              Loading Gallery...
            </span>
          </div>
        </div>
      }
    >
      <GalleryPageMain />
    </Suspense>
  );
}
