export type CourseCategory =
  | 'Entry Test'
  | 'Intermediate (F.Sc)'
  | 'Matriculation'
  | 'Language & Skills'
  | 'Computer Science';

export interface Course {
  id: string;
  title: string;
  code: string;
  category: CourseCategory;
  tagline: string;
  description: string;
  duration: string;
  timing: string;
  sessionsPerWeek: number;
  instructorName: string;
  instructorRole: string;
  highlights: string[];
  curriculum: string[];
  targetAudience: string;
  featured?: boolean;
  slug?: string;
  fee?: string;
  prerequisites?: string[];
  image?: string;
}

export interface CourseItem {
  id: string;
  title: string;
  enrollTitle: string;
  categoryTag: string;
  badge: string;
  badgeClass: string;
  image: string;
  duration: string;
  schedule: string;
  description: string;
  features: string[];
  type: 'core' | 'specialty';
  icon?: React.ElementType;
  fee?: string;
  syllabus?: string[];
}
