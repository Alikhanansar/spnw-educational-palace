import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ContactPageMain from '@/components/ContactPageMain';
import { academyData } from '@/data/academy';
import { SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact Us | SPNW Educational Palace - Hayatabad, Peshawar',
  description:
    'Visit or contact SPNW Educational Palace at House #747, Street 33, D-4, Phase 1, Super Market, Hayatabad, Peshawar, Khyber Pakhtunkhwa, Pakistan. Inquire about English Language Courses, Computer Science & IT programs, and admissions.',
  keywords: [
    'Contact SPNW Educational Palace',
    'SPNW Educational Palace Address',
    'House 747 Street 33 D-4 Phase 1 Super Market Hayatabad Peshawar',
    'Academy in Phase 1 Hayatabad Peshawar',
    'SPNW Peshawar Location',
  ],
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact Us | SPNW Educational Palace - Hayatabad, Peshawar',
    description:
      'Campus Address: House #747, Street 33, D-4, Phase 1, Super Market, Hayatabad, Peshawar, Khyber Pakhtunkhwa, Pakistan. Connect with our admissions team.',
    url: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  const contactPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact SPNW Educational Palace',
    url: `${SITE_URL}/contact`,
    mainEntity: {
      '@type': ['EducationalOrganization', 'LocalBusiness'],
      name: academyData.name,
      url: SITE_URL,
      hasMap: academyData.location.googleMapsUrl,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'House #747, Street 33, D-4, Phase 1, Super Market',
        addressLocality: 'Hayatabad, Peshawar',
        addressRegion: 'Khyber Pakhtunkhwa',
        addressCountry: 'PK',
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#061D35] flex items-center justify-center text-[#F5B83D]">
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 border-4 border-[#F5B83D] border-t-transparent rounded-full animate-spin" />
              <span className="text-sm font-semibold tracking-wider uppercase">
                Loading Contact Page...
              </span>
            </div>
          </div>
        }
      >
        <ContactPageMain />
      </Suspense>
    </>
  );
}
