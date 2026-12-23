/**
 * Brand constants and global settings for SPNW Educational Palace
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_APP_URL?.trim() || 'https://spnwedupalace.edu.pk'
).replace(/\/+$/, '');

export const OFFICIAL_CONTACT_EMAIL = 'spnwedu@gmail.com';
export const OFFICIAL_PHONE = '03361325672';
export const OFFICIAL_ADDRESS =
  'H# 747, Street 33, D4 Phase 1, Supermarket, Hayatabad, Peshawar, Pakistan.';
export const OFFICIAL_GOOGLE_MAPS_URL =
  'https://maps.app.goo.gl/ep5s4k6p5iXQr7EB9?g_st=iwb';
export const OFFICIAL_GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1sSPNW+Educational+Palace';

export const BRAND = {
  name: 'SPNW Educational Palace',
  shortName: 'SPNW Palace',
  tagline: 'Learn • Grow • Succeed',
  established: 'May 2003',
  colors: {
    navy: '#061D35',
    darkBlue: '#082746',
    gold: '#F5B83D',
    goldWarm: '#FFC957',
    goldDark: '#D49B28',
    lightBg: '#F5F8FC',
    surface: '#FFFFFF',
    textMain: '#061D35',
    textMuted: '#647B98',
  },
  contact: {
    phonePrimary: OFFICIAL_PHONE,
    phoneSecondary: OFFICIAL_PHONE,
    whatsapp: OFFICIAL_PHONE,
    whatsappUrl: 'https://wa.me/923361325672?text=Salam%2C%20I%20would%20like%20to%20inquire%20about%20admissions%20at%20SPNW%20Educational%20Palace',
    email: OFFICIAL_CONTACT_EMAIL,
    admissionsEmail: OFFICIAL_CONTACT_EMAIL,
    location: OFFICIAL_ADDRESS,
    googleMapsUrl: OFFICIAL_GOOGLE_MAPS_URL,
  },
  timing: {
    weekday: '2:00 PM – 8:00 PM, Monday – Saturday',
    weekend: 'Sunday: Closed',
  },
};

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/spnwedupalace',
  instagram: 'https://instagram.com/spnwedupalace',
  youtube: 'https://youtube.com/@spnwedupalace',
  linkedin: 'https://linkedin.com/company/spnw-educational-palace',
};
