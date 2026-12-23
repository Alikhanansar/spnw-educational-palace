/**
 * Form validation schemas and helpers for Contact and Admissions
 */

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export const admissionProgramOptions = [
  { value: 'Beginner English (Foundation Level)', label: 'Beginner English (Foundation Level)' },
  { value: 'A1 Level English', label: 'A1 Level English' },
  { value: 'A2 Level English', label: 'A2 Level English' },
  { value: 'B1 Level English', label: 'B1 Level English' },
  { value: 'B2 Level English', label: 'B2 Level English' },
  { value: 'Perspectives One', label: 'Perspectives One' },
  { value: 'Perspectives Two', label: 'Perspectives Two' },
  { value: 'Special Grammar Class', label: 'Special Grammar Class' },
  { value: 'Special Pronunciation Class', label: 'Special Pronunciation Class' },
  { value: 'Special Conversation Class', label: 'Special Conversation Class' },
  { value: 'MS Office (Word, Excel, PowerPoint)', label: 'MS Office (Word, Excel, PowerPoint)' },
  { value: 'CIT (Certificate in IT)', label: 'CIT (Certificate in IT)' },
  { value: 'DIT (Diploma in IT)', label: 'DIT (Diploma in IT)' },
  { value: 'Handwriting & Calligraphy', label: 'Handwriting & Calligraphy' },
  { value: 'English Language Institute (General)', label: 'English Language Institute (General)' },
  { value: 'Computer Institute (General)', label: 'Computer Institute (General)' },
  { value: 'Computer - Web Development Essentials', label: 'Computer - Web Development Essentials' },
];

export function isAdmissionProgram(program: string): boolean {
  return admissionProgramOptions.some((option) => option.value === program);
}

/**
 * Resolves a specific course, exam, or department title passed to EnrollmentModal
 * onto one of the official backend-validated admissionProgramOptions values.
 */
export function resolveAdmissionProgram(courseName?: string | null): string {
  if (!courseName) return '';
  const trimmed = courseName.trim();
  if (!trimmed) return '';
  if (isAdmissionProgram(trimmed)) return trimmed;

  const lower = trimmed.toLowerCase();

  // Handwriting & Calligraphy (check before generic 'english' / 'beginner' checks)
  if (
    lower.includes('handwriting') ||
    lower.includes('calligraphy') ||
    lower.includes('cursive') ||
    lower.includes('lettering')
  ) {
    return 'Handwriting & Calligraphy';
  }

  // English progression levels & specializations
  if (lower.includes('blue beginner') || lower.includes('beginner')) {
    return 'Beginner English (Foundation Level)';
  }
  if (/\ba1\b/.test(lower)) return 'A1 Level English';
  if (/\ba2\b/.test(lower)) return 'A2 Level English';
  if (/\bb1\b/.test(lower)) return 'B1 Level English';
  if (/\bb2\b/.test(lower)) return 'B2 Level English';
  if (lower.includes('perspectives one')) return 'Perspectives One';
  if (lower.includes('perspectives two')) return 'Perspectives Two';
  if (lower.includes('grammar')) return 'Special Grammar Class';
  if (lower.includes('pronunciation')) return 'Special Pronunciation Class';
  if (lower.includes('conversation')) return 'Special Conversation Class';

  // Upper Advanced C1/C2, International English Exams, and general English
  if (
    /\bc1\b|\bc2\b/.test(lower) ||
    lower.includes('ielts') ||
    lower.includes('pte') ||
    lower.includes('duolingo') ||
    lower.includes('languagecert') ||
    lower.includes('oxford ellt') ||
    lower.includes('toefl') ||
    lower.includes('cambridge') ||
    /\boet\b/.test(lower) ||
    lower.includes('english')
  ) {
    return 'English Language Institute (General)';
  }

  // IT Diplomas (check before MS Office so "Office Automation Diploma" maps accurately)
  if (/\bcit\b/.test(lower) || lower.includes('certificate in information technology')) {
    return 'CIT (Certificate in IT)';
  }
  if (/\bdit\b/.test(lower) || lower.includes('diploma in information technology')) {
    return 'DIT (Diploma in IT)';
  }

  // Microsoft Office suite
  if (
    lower.includes('ms word') ||
    lower.includes('ms excel') ||
    lower.includes('ms powerpoint') ||
    lower.includes('ms access') ||
    lower.includes('ms outlook') ||
    lower.includes('office automation') ||
    lower.includes('ms office')
  ) {
    return 'MS Office (Word, Excel, PowerPoint)';
  }

  // Web Development & Programming
  if (
    lower.includes('html') ||
    lower.includes('css') ||
    lower.includes('javascript') ||
    lower.includes('python') ||
    lower.includes('web design') ||
    lower.includes('web development') ||
    lower.includes('wordpress') ||
    lower.includes('database management')
  ) {
    return 'Computer - Web Development Essentials';
  }

  // Other Computer, Graphic Designing & Digital Skills courses
  if (
    lower.includes('computer') ||
    lower.includes('ms windows') ||
    lower.includes('typing') ||
    lower.includes('photoshop') ||
    lower.includes('illustrator') ||
    lower.includes('coreldraw') ||
    lower.includes('canva') ||
    lower.includes('video editing') ||
    lower.includes('premiere') ||
    lower.includes('photo editing') ||
    lower.includes('freelancing') ||
    lower.includes('digital marketing') ||
    lower.includes('social media') ||
    /\bseo\b/.test(lower) ||
    lower.includes('e-commerce') ||
    lower.includes('ai tools') ||
    lower.includes('artificial intelligence')
  ) {
    return 'Computer Institute (General)';
  }

  return '';
}

export function validateContactForm(data: {
  name: string;
  contact: string;
  message: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Please provide a valid full name (minimum 2 characters).';
  }

  if (!data.contact || data.contact.trim().length < 5) {
    errors.contact = 'Please provide a valid phone number or email address.';
  } else {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contact.trim());
    const isPhone = /^(\+92|0)?[0-9]{10,11}$/.test(data.contact.trim().replace(/[\s-]/g, ''));
    if (!isEmail && !isPhone && data.contact.trim().length < 7) {
      errors.contact = 'Please enter a valid Pakistani phone number or email.';
    }
  }

  if (!data.message || data.message.trim().length < 5) {
    errors.message = 'Please provide message details (minimum 5 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateAdmissionForm(data: {
  fullName: string;
  phone: string;
  program: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required (minimum 2 characters).';
  }

  if (!data.phone || data.phone.trim().length < 7) {
    errors.phone = 'A valid contact phone number is required.';
  }

  if (!data.program || data.program.trim().length === 0) {
    errors.program = 'Please select an academic or language program.';
  } else if (!isAdmissionProgram(data.program.trim())) {
    errors.program = 'Please select a valid available course.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
