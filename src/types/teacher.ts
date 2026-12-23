export interface CropCoordinates {
  bgX: number;
  bgY: number;
  bgSize: string;
}

export const DEFAULT_CROP_COORDINATES: CropCoordinates = {
  bgX: 50,
  bgY: 50,
  bgSize: 'cover',
};

export interface ManagingDirector {
  id: string;
  name: string;
  role: string;
  designation?: string;
  qualification?: string;
  department?: string;
  bio: string;
  excerpt?: string;
  fullBiography?: string;
  image: string;
  fallbackImage: string;
  cropCoordinates?: CropCoordinates;
}

export type TeacherCategory = 'english' | 'computer' | 'special';

export interface TeacherRecord {
  id: string;
  number?: string;
  displayOrder?: number;
  name: string;
  role: string;
  designation?: string;
  gender?: 'male' | 'female';
  category: TeacherCategory;
  categoryLabel: string;
  bio: string;
  fullBiography?: string;
  specialties: string;
  qualification?: string;
  image: string;
  fallbackImage: string;
  cropCoordinates?: CropCoordinates;
  iconType:
    | 'screen'
    | 'book'
    | 'headphones'
    | 'speech'
    | 'chat'
    | 'award'
    | 'pen'
    | 'badge'
    | 'desktop'
    | 'laptop'
    | 'code'
    | 'server'
    | 'database'
    | 'palette'
    | 'mic'
    | 'cap'
    | 'pentool'
    | 'quill';
}

export interface Trainer {
  id: string;
  name: string;
  designation: string;
  department: string;
  qualification: string;
  experienceYears: number;
  bio: string;
  specialization: string[];
  image: string;
  officeHours: string;
}
