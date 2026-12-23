export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'courses' | 'admissions' | 'fees';
}

export const academyFAQs: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'admissions',
    question: 'How do I apply for admission at SPNW Educational Palace?',
    answer:
      'You can begin your admission process by submitting a course inquiry through our website, contacting us on WhatsApp, or visiting our campus in Hayatabad, Peshawar. Our team will guide you through course selection and enrolment.',
  },
  {
    id: 'faq-2',
    category: 'courses',
    question: 'What levels are offered in the English Language Institute?',
    answer:
      'Our English Language Institute offers a structured seven-stage learning pathway: Beginner, A1 (Elementary Foundation), A2 (Elementary Development), B1 (Intermediate), B2 (Upper-Intermediate), C1 (Advanced), and C2 (Proficiency). We also offer specialized courses in Grammar, Pronunciation, and Conversation.',
  },
  {
    id: 'faq-3',
    category: 'courses',
    question: 'What computing and IT courses are available?',
    answer:
      'Our Computer and IT programmes include Basic Computer Courses, Microsoft Office Courses, Office Automation, CIT, DIT, Office Automation Diploma, Computer Applications Diploma, Graphic Designing and Multimedia, Digital Skills and Freelancing, and Web Development and Programming.',
  },
  {
    id: 'faq-4',
    category: 'general',
    question: 'Are classes available at flexible timings?',
    answer:
      'Classes at SPNW Educational Palace are scheduled between 2:00 PM and 8:00 PM. Please contact our admissions team for available batch timings.',
  },
  {
    id: 'faq-5',
    category: 'general',
    question: 'Are recognized completion certificates provided?',
    answer:
      'Students who successfully complete their course requirements may receive a certificate of completion issued by SPNW Educational Palace. Please contact our administration for details about the requirements for your chosen programme.',
  },
  {
    id: 'faq-6',
    category: 'fees',
    question: 'Are there merit scholarships or sibling discounts available?',
    answer:
      'For information about current fee concessions, scholarships, or sibling discounts, please contact our administration. Availability and eligibility can be confirmed by our admissions team.',
  },
];
