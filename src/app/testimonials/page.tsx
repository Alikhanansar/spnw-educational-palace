import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Home, ChevronRight, Star } from 'lucide-react';
import TestimonialsGrid from '@/components/testimonials/TestimonialsGrid';
import WriteReviewButton from '@/components/testimonials/WriteReviewButton';
import { SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Student Testimonials & Reviews | SPNW Educational Palace',
  description:
    'Read genuine reviews, success stories, and alumni testimonials from English language students, computer programming scholars, and academic coaching candidates at SPNW Educational Palace in Hayatabad, Peshawar.',
  alternates: {
    canonical: `${SITE_URL}/testimonials`,
  },
};

export default function TestimonialsPage() {
  return (
    <div className="flex flex-col flex-1 w-full bg-[#F5F8FC] text-[#061D35]">
      {/* 1. Testimonials Hero */}
      <section className="bg-[#061D35] text-white flex flex-col justify-end sm:min-h-[540px] lg:min-h-[640px] xl:min-h-[700px] border-b-2 border-[#F5B83D]/50 relative overflow-hidden">
        {/* Authentic SPNW Landscape Background Photograph — Full Frame on Mobile, Full-Bleed Top-Aligned on Desktop */}
        <div className="relative w-full aspect-[16/9] sm:aspect-auto sm:absolute sm:inset-0 z-0">
          <Image
            src="/images/gallery/24.jpeg"
            alt="SPNW Educational Palace students and faculty holding trophies and awards"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top brightness-[1.05] contrast-[1.03] saturate-[1.05]"
          />
          {/* Smooth bottom blend into navy on mobile so 100% of people stay uncropped */}
          <div className="absolute inset-x-0 bottom-0 h-20 sm:hidden bg-gradient-to-t from-[#061D35] via-[#061D35]/60 to-transparent pointer-events-none" />
          {/* Balanced symmetric desktop/tablet navy gradient: keeps upper banner & faces bright while anchoring crisp centered white text */}
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#061D35]/95 via-[#061D35]/56 via-48% to-[#061D35]/14 pointer-events-none" />
          <div className="hidden sm:block absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(6,29,53,0.45)_0%,transparent_72%)] pointer-events-none" />
        </div>

        {/* Subtle Gold & Navy Branding Accents */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#F5B83D]/60 to-transparent z-10 pointer-events-none" />

        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 -mt-4 pb-12 sm:mt-0 sm:pt-36 sm:pb-12 lg:pt-52 lg:pb-14 relative z-10 flex flex-col items-center text-center">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 sm:mb-5 flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-200"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-[#F5B83D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] rounded px-1 py-0.5"
            >
              <Home className="w-4 h-4 text-[#F5B83D]" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-[#FFC957] font-medium" aria-current="page">
              Testimonials
            </span>
          </nav>

          <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#082746]/90 backdrop-blur-sm text-[#F5B83D] border border-[#F5B83D]/50 mb-4 shadow-md">
              <Star className="w-4 h-4 fill-current text-[#F5B83D]" aria-hidden="true" />
              <span>Verified Student Feedback</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.1rem] font-bold tracking-[-0.015em] text-white mb-4 leading-[1.15] drop-shadow-[0_2px_10px_rgba(6,29,53,0.85)]">
              Real Stories of <span className="text-[#F5B83D]">Growth &amp; Success</span>
            </h1>

            <p className="text-[15px] sm:text-lg text-slate-100/95 max-w-2xl mx-auto leading-[1.6] font-normal drop-shadow-[0_1px_6px_rgba(6,29,53,0.85)]">
              Discover how SPNW Educational Palace helps learners overcome language hesitation, master modern computing skills, and achieve distinction in board examinations.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <WriteReviewButton />
              <span className="text-xs sm:text-sm text-slate-200 drop-shadow-[0_1px_4px_rgba(6,29,53,0.85)]">
                Studied at SPNW? Share your honest experience with future learners.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Grid of Testimonials */}
      <section className="py-14 sm:py-20 lg:py-24 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TestimonialsGrid />
        </div>
      </section>

    </div>
  );
}
