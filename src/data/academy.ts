import { AcademyInfo } from '@/types';
import {
  OFFICIAL_ADDRESS,
  OFFICIAL_CONTACT_EMAIL,
  OFFICIAL_GOOGLE_MAPS_EMBED_URL,
  OFFICIAL_GOOGLE_MAPS_URL,
  OFFICIAL_PHONE,
} from '@/lib/constants';

export interface OfficialAcademyInfo extends AcademyInfo {
  location: AcademyInfo['location'] & {
    fullAddress: string;
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
  };
}

export const academyData: OfficialAcademyInfo = {
  name: 'SPNW Educational Palace',
  shortName: 'SPNW Palace',
  motto: 'Excellence in Pedagogy, Discipline in Character',
  tagline: 'Hayatabad’s Premier Academy for English Language Mastery, Computer Education & Practical Skills',
  established: 'May 2003',
  location: {
    street: 'H# 747, Street 33, D4',
    sector: 'Phase 1, Supermarket, Hayatabad',
    city: 'Peshawar',
    province: 'Khyber Pakhtunkhwa',
    country: 'Pakistan',
    landmark: 'Phase 1, Super Market, Hayatabad, Peshawar',
    fullAddress: OFFICIAL_ADDRESS,
    googleMapsUrl: OFFICIAL_GOOGLE_MAPS_URL,
    googleMapsEmbedUrl: OFFICIAL_GOOGLE_MAPS_EMBED_URL,
  },
  contact: {
    phonePrimary: OFFICIAL_PHONE,
    phoneSecondary: OFFICIAL_PHONE,
    whatsapp: OFFICIAL_PHONE,
    whatsappLink: 'https://wa.me/923361325672?text=Salam%2C%20I%20would%20like%20to%20inquire%20about%20admissions%20at%20SPNW%20Educational%20Palace%20Hayatabad',
    email: OFFICIAL_CONTACT_EMAIL,
    admissionsEmail: OFFICIAL_CONTACT_EMAIL,
  },
  timings: {
    weekday: '2:00 PM – 8:00 PM, Monday – Saturday',
    weekend: 'Sunday: Closed',
  },
};

export const institutionalPillars = [
  {
    title: 'Concept-First Pedagogy',
    description: 'We replace rote memorization with foundational conceptual understanding, analytical inquiry, and structured application to competitive formats.',
    iconName: 'BookOpen',
  },
  {
    title: 'Verified Senior Faculty',
    description: 'Direct instruction led by dedicated educators specializing in English language fluency, modern computing, and practical skills development.',
    iconName: 'GraduationCap',
  },
  {
    title: 'Rigorous Diagnostic Testing',
    description: 'Weekly topical assessments, standardized chapter quizzes, and full-length exam simulations calibrated to board and university admission criteria.',
    iconName: 'ClipboardCheck',
  },
  {
    title: 'Modern Learning Infrastructure',
    description: 'Digitally integrated lecture rooms, hands-on science laboratories, an extensive academic reference library, and dedicated faculty consultation lounges.',
    iconName: 'Building2',
  },
  {
    title: 'Transparent Student Monitoring',
    description: 'Bi-weekly academic progress reviews, attendance notification, and scheduled parent-teacher evaluations to ensure steady improvement.',
    iconName: 'LineChart',
  },
  {
    title: 'Disciplined & Safe Campus',
    description: 'A focused, distraction-free environment in the heart of Hayatabad with strict campus safety, separate study desks, and dedicated mentor hours.',
    iconName: 'ShieldCheck',
  },
];
