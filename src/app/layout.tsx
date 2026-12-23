import type { Metadata } from 'next';
import { Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ui/ScrollToTop';
import PageTransition from '@/components/animations/PageTransition';
import AiAdvisor from '@/components/AiAdvisor';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import { AuthProvider } from '@/context/AuthContext';
import { academyData } from '@/data/academy';
import { SITE_URL } from '@/lib/constants';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700'],
  style: ['normal'],
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
  fallback: ['Arial', 'Helvetica', 'sans-serif'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SPNW Educational Palace | Hayatabad, Peshawar',
    template: '%s | SPNW Educational Palace',
  },
  icons: {
    icon: '/images/hero/navbar%20logo.jpeg',
    apple: '/images/hero/navbar%20logo.jpeg',
  },

  description:
    'SPNW Educational Palace at House #747, Street 33, D-4, Phase 1, Super Market, Hayatabad, Peshawar, Khyber Pakhtunkhwa, Pakistan. Offering English Language mastery, IELTS preparation, Computer Science & IT programs, and academic excellence.',
  keywords: [
    'SPNW Educational Palace',
    'Academy in Hayatabad Peshawar',
    'Phase 1 Super Market Hayatabad',
    'English Language Institute Hayatabad Peshawar',
    'Computer Institute Hayatabad Peshawar',
    'IELTS Preparation Peshawar',
    'Web Development Courses Hayatabad',
    'Graphic Designing Peshawar',
    'Calligraphy and Handwriting Courses',
    'Best Academy Hayatabad Peshawar'
  ],
  authors: [{ name: 'SPNW Educational Palace' }],
  creator: 'SPNW Educational Palace',
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: SITE_URL,
    siteName: 'SPNW Educational Palace',
    title: 'SPNW Educational Palace | Premier Academy in Hayatabad, Peshawar',
    description:
      'Empowering learners in Hayatabad, Peshawar since May 2003 with English language education, computer & IT training, calligraphy, and academic guidance.',
    images: [
      {
        url: '/images/og-campus-1200x630.jpg',
        width: 1200,
        height: 630,
        alt: 'SPNW Educational Palace Students, Faculty & Campus, Hayatabad Peshawar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SPNW Educational Palace | Hayatabad, Peshawar',
    description:
      'Premier English language and computer institute in Hayatabad, Peshawar since May 2003.',
    images: ['/images/og-campus-1200x630.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    name: academyData.name,
    url: SITE_URL,
    logo: `${SITE_URL}/images/hero/navbar%20logo.jpeg`,
    image: `${SITE_URL}/images/og-campus-1200x630.jpg`,
    description:
      'SPNW Educational Palace located at House #747, Street 33, D-4, Phase 1, Super Market, Hayatabad, Peshawar, Khyber Pakhtunkhwa, Pakistan.',
    hasMap: academyData.location.googleMapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'House #747, Street 33, D-4, Phase 1, Super Market',
      addressLocality: 'Hayatabad, Peshawar',
      addressRegion: 'Khyber Pakhtunkhwa',
      addressCountry: 'PK',
    },
  };

  return (
    <html
      lang="en"
      dir="rtl"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} scroll-smooth`}
    >
      <body dir="ltr" className="font-sans flex min-h-screen flex-col bg-[#F5F7FB] text-[#0F172A] selection:bg-[#D4A017] selection:text-[#0B1730]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <AuthProvider>
          <Navbar />
          <main id="main-content" className="flex-1 flex flex-col w-full overflow-x-hidden">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <ScrollToTop />
          <AiAdvisor />
          <FloatingWhatsapp />
        </AuthProvider>
      </body>
    </html>
  );
}
