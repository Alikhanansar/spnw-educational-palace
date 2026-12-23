export type InquiryInterest = 'english' | 'computer' | 'general' | 'admissions';

export interface ContactInquiry {
  id: string;
  name: string;
  contact: string;
  interest: InquiryInterest;
  message: string;
  submittedAt: string;
}

export interface ContactFormData {
  fullName: string;
  emailOrPhone: string;
  interest: InquiryInterest;
  message: string;
}

export interface AdmissionApplication {
  id: string;
  fullName: string;
  guardianName?: string;
  phone: string;
  email?: string;
  program: string;
  shiftPreference?: 'morning' | 'evening' | 'weekend';
  academicBackground?: string;
  address?: string;
  message?: string;
  submittedAt: string;
}
