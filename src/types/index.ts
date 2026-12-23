export * from './course';
export * from './teacher';
export * from './testimonial';
export * from './contact';
export * from './attendance';

export interface Facility {
  id: string;
  title: string;
  description: string;
  image: string;
  badge: string;
  features: string[];
}

export interface AcademyInfo {
  name: string;
  shortName: string;
  motto: string;
  tagline: string;
  established: string;
  location: {
    street: string;
    sector: string;
    city: string;
    province: string;
    country: string;
    landmark: string;
    fullAddress?: string;
    googleMapsUrl?: string;
    googleMapsEmbedUrl?: string;
  };
  contact: {
    phonePrimary: string;
    phoneSecondary: string;
    whatsapp: string;
    whatsappLink: string;
    email: string;
    admissionsEmail: string;
  };
  timings: {
    weekday: string;
    weekend: string;
  };
}
