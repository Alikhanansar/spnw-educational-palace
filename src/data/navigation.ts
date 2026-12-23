export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  description?: string;
}

export const headerNavItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Courses', href: '/courses', badge: 'Featured' },
  { label: 'Teachers', href: '/teachers' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
];

export const footerQuickLinks: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'All Courses', href: '/courses' },
  { label: 'Our Faculty', href: '/teachers' },
  { label: 'About SPNW', href: '/about' },
  { label: 'Campus Gallery', href: '/gallery' },
  { label: 'Student Reviews', href: '/testimonials' },
  { label: 'Teacher Attendance', href: '/teacher-attendance' },
  { label: 'Contact Us', href: '/contact' },
];

export const footerLegalLinks: NavItem[] = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
];
