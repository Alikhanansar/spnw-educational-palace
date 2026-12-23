import React from 'react';
import type { Metadata } from 'next';
import AboutHero from '@/components/about/AboutHero';
import AboutInstitute from '@/components/about/OurStory';
import VisionMission from '@/components/about/VisionMission';
import OurValues from '@/components/about/OurValues';
import { SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us | SPNW Educational Palace - Hayatabad, Peshawar',
  description:
    'Established in May 2003 under the visionary leadership of Chairman Mr. Rahmat Ullah, SPNW Educational Palace empowers individuals through English language mastery, computer education, calligraphy, and tuition classes in Hayatabad, Peshawar.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About SPNW Educational Palace | Empowering Minds, Shaping Futures',
    description:
      'Established in May 2003, SPNW Educational Palace stands as a symbol of educational excellence, commitment, and continuous growth in Hayatabad, Peshawar.',
    url: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full bg-white">
      <AboutHero />
      <AboutInstitute />
      <VisionMission />
      <OurValues />
    </div>
  );
}
