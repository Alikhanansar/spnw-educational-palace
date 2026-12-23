import React from 'react';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Hero from '@/components/home/Hero';
import Statistics from '@/components/home/Statistics';
import DeferredHomeSections from '@/components/home/DeferredHomeSections';
import { SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

const CoursesPreview = dynamic(() => import('@/components/home/CoursesPreview'));
const AboutPreview = dynamic(() => import('@/components/home/AboutPreview'));
const WhyChooseUs = dynamic(() => import('@/components/home/WhyChooseUs'));

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-[#F5F8FC]">
      {/* 1. Cinematic Hero Section with Automatic Moving Carousel */}
      <Hero />

      {/* 2. Four Statistics Metrics Strip */}
      <Statistics />

      {/* 3. Courses Section: Learn Today, Lead Tomorrow */}
      <CoursesPreview />

      {/* 4. About SPNW: Empowering Students for a Brighter Future */}
      <AboutPreview />

      {/* 5. Why Choose SPNW: Your Growth Is Our Priority */}
      <WhyChooseUs />

      {/* 6–9. Deferred Below-the-Fold Sections (Leadership, Testimonials, Gallery, FAQ) */}
      <DeferredHomeSections />
    </div>
  );
}
