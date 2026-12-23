// SPNW Educational Palace — Verified AI Study Knowledge Base
// Verified official institute data covering academic programs, levels, timings, admissions & faculty

import { OFFICIAL_CONTACT_EMAIL, OFFICIAL_PHONE } from '@/lib/constants';

export interface KnowledgeItem {
  keywords: string[];
  response: string;
}

export const instituteInfo = {
  name: 'SPNW Educational Palace',
  tagline: 'English Language Institute | Computer Institute',
  phone: OFFICIAL_PHONE,
  mobile: OFFICIAL_PHONE,
  whatsapp: OFFICIAL_PHONE,
  email: OFFICIAL_CONTACT_EMAIL,
  address: 'House #747, Street 33, D-4, Phase 1, Super Market, Hayatabad, Peshawar, Khyber Pakhtunkhwa, Pakistan.',
  timings: '2:00 PM – 8:00 PM, Monday – Saturday',
};

export const aiKnowledgeBase: KnowledgeItem[] = [
  {
    keywords: [
      'courses',
      'course',
      'program',
      'programmes',
      'what do you offer',
      'classes',
      'curriculum',
      'subjects',
    ],
    response:
      'SPNW Educational Palace offers eight major educational programme areas:\n\n1. English Language Education (Beginner to Upper Advanced)\n2. International English Examination Preparation (IELTS, PTE, Duolingo DET, LanguageCert, Oxford ELLT, TOEFL, Cambridge, OET)\n3. Computer & IT Education (Basic Computer, Microsoft Office Suite & Diplomas)\n4. Graphic Designing and Multimedia (Photoshop, Illustrator, CorelDRAW, Premiere Pro, Canva)\n5. Web Development & Programming (HTML/CSS, JavaScript, Python, WordPress, Databases)\n6. Digital Skills & Freelancing (Freelancing, Digital Marketing, SEO, E-commerce, AI Tools)\n7. Calligraphy & Handwriting (English & Urdu Handwriting & Fine Calligraphy)\n8. Tuition Classes (Concept-based school coaching)\n\nYou can explore complete details on our Courses page.',
  },
  {
    keywords: [
      'english',
      'spoken english',
      'language',
      'fluency',
      'grammar',
      'pronunciation',
      'conversation',
      'ielts',
    ],
    response:
      'Our English Language Institute offers a structured progression across 4 tiers:\n\n• Beginner Level: SPNW Series Blue Beginner, A1 Elementary, and A2 Development.\n• Intermediate Level: SPNW Series B1 & B2.\n• Advanced Level: SPNW Series C1 & C2.\n• Upper Advanced Specializations: Special Conversation, Special Grammar, and Special Pronunciation.\n\nClasses focus on practical communication, overcoming hesitation, and real-world fluency.',
  },
  {
    keywords: [
      'exam',
      'exams',
      'test',
      'tests',
      'ielts',
      'pte',
      'duolingo',
      'det',
      'toefl',
      'oxford',
      'languagecert',
      'cambridge',
      'oet',
    ],
    response:
      'We provide targeted, result-oriented preparation for all leading international English examinations:\n\n• IELTS (Academic, General Training, and UKVI)\n• PTE (Pearson Test of English)\n• Duolingo English Test (DET)\n• LanguageCert International ESOL (A1–C2)\n• Oxford ELLT (University Admission Test)\n• TOEFL iBT\n• Cambridge English Qualifications\n• OET (Occupational English Test for Healthcare)\n\nOur approach includes diagnostic assessment, format mastery, skill enhancement, and regular mock evaluations.',
  },
  {
    keywords: [
      'computer',
      'it',
      'information technology',
      'ms office',
      'excel',
      'word',
      'powerpoint',
      'typing',
      'cit',
      'dit',
      'diploma',
    ],
    response:
      'Our Computer & Information Technology programs include:\n\n• Basic Computer: MS Windows, Typing Skills & Keyboarding.\n• Microsoft Office: MS Word, MS Excel (Basic & Formulas), PowerPoint, Access, Outlook & Office Automation.\n• IT Diplomas: CIT (Certificate in IT), DIT (Diploma in IT), Office Automation Diploma, and Computer Applications Diploma.\n\nAll courses are conducted in our modern, fully equipped computer lab in Hayatabad.',
  },
  {
    keywords: [
      'graphic',
      'graphics',
      'design',
      'designing',
      'multimedia',
      'photoshop',
      'illustrator',
      'coreldraw',
      'canva',
      'video editing',
      'premiere',
    ],
    response:
      'Our Graphic Designing and Multimedia track covers:\n\n• Adobe Photoshop (Image manipulation & creative art)\n• Adobe Illustrator (Vector illustrations & branding)\n• CorelDRAW (Print design & commercial layout)\n• Canva (Modern social & commercial graphics)\n• Video Editing & Adobe Premiere Pro (Video production & post-processing)\n• Photo Editing & Retouching techniques.',
  },
  {
    keywords: [
      'web',
      'web development',
      'programming',
      'coding',
      'python',
      'javascript',
      'html',
      'css',
      'wordpress',
      'database',
    ],
    response:
      'Our Web Development and Programming track prepares students for tech careers:\n\n• HTML & CSS (Responsive frontend design)\n• JavaScript (Interactive modern web scripting)\n• Python Programming (Foundations to practical programming)\n• Web Designing (UI/UX layout and styling)\n• WordPress (CMS website setup and management)\n• Database Management (Relational database fundamentals).',
  },
  {
    keywords: [
      'freelance',
      'freelancing',
      'digital marketing',
      'seo',
      'e-commerce',
      'ecommerce',
      'ai tools',
      'artificial intelligence',
      'fiverr',
      'upwork',
    ],
    response:
      'Our Digital Skills & Freelancing track teaches high-income online skills:\n\n• Freelancing (Profile creation, bidding & client management on Upwork/Fiverr)\n• Digital Marketing & Social Media Marketing\n• SEO — Search Engine Optimization\n• E-commerce store management\n• Artificial Intelligence (AI) Tools for modern productivity and workflow.',
  },
  {
    keywords: [
      'calligraphy',
      'handwriting',
      'writing',
      'cursive',
      'urdu writing',
      'english writing',
      'lettering',
    ],
    response:
      'Our Calligraphy and Handwriting Classes help students develop neat, elegant, and professional writing:\n\n• English Handwriting Improvement\n• Urdu Handwriting Improvement\n• English Calligraphy\n• Urdu Nastaliq Calligraphy\n• Cursive Writing\n• Creative Lettering\n• Handwriting for Beginners\n\nGuided by practical exercises, penmanship techniques, and personalized feedback.',
  },
  {
    keywords: [
      'tuition',
      'school',
      'coaching',
      'academy',
      'academic',
      'grades',
      'tuition classes',
    ],
    response:
      'At SPNW Educational Palace, our Tuition Classes are designed to strengthen students\' academic foundations and improve their understanding of school subjects through concept-based learning and dedicated mentorship.',
  },
  {
    keywords: [
      'timing',
      'timings',
      'hours',
      'schedule',
      'time',
      'shifts',
      'batch',
      'batches',
      'when are you open',
    ],
    response:
      'Our official institute timings are:\n\n• Monday – Saturday: 2:00 PM – 8:00 PM\n\nPlease contact our admissions office at 03361325672 or visit our campus for available class and batch schedules.',
  },
  {
    keywords: [
      'fee',
      'fees',
      'cost',
      'price',
      'discount',
      'scholarship',
      'charges',
      'installment',
    ],
    response:
      'Our fee structure is affordable and varies depending on the course and level.\n\nWe also offer merit-based fee concessions for top performers and special sibling discounts.\n\nFor exact fee details and diagnostic assessment, please visit our admissions office in Hayatabad or chat with us on WhatsApp (03361325672).',
  },
  {
    keywords: [
      'enroll',
      'enrollment',
      'admission',
      'admissions',
      'how to join',
      'how to enroll',
      'apply',
      'register',
      'registration',
    ],
    response:
      'Enrolling at SPNW Educational Palace is easy:\n\n1. Online: Click the "Inquire Now" button at the top of our website to submit your details.\n2. WhatsApp: Send a message to 03361325672 for instant counseling.\n3. On-Campus: Visit our main campus at House #747, Street 33, D-4, Phase 1, Super Market, Hayatabad, Peshawar for a free diagnostic assessment and batch selection.',
  },
  {
    keywords: [
      'location',
      'address',
      'where are you',
      'where is spnw',
      'campus',
      'hayatabad',
      'peshawar',
      'map',
    ],
    response:
      'SPNW Educational Palace is located in Hayatabad, Peshawar:\n\n📍 House #747, Street 33, D-4, Phase 1, Super Market, Hayatabad, Peshawar, Khyber Pakhtunkhwa, Pakistan.\n\nPhone / WhatsApp: 03361325672.',
  },
  {
    keywords: [
      'contact',
      'phone',
      'number',
      'whatsapp',
      'email',
      'call',
      'helpline',
    ],
    response: `You can reach the SPNW Admissions & Information Office through:\n\n📞 Phone Helpline: ${OFFICIAL_PHONE}\n💬 WhatsApp: ${OFFICIAL_PHONE}\n✉️ Email: ${OFFICIAL_CONTACT_EMAIL}\n🏛️ Campus: House #747, Street 33, D-4, Phase 1, Super Market, Hayatabad, Peshawar.`,
  },
  {
    keywords: [
      'teachers',
      'teacher',
      'faculty',
      'instructors',
      'instructor',
      'professors',
      'who teaches',
      'staff',
    ],
    response:
      'Our faculty comprises certified language specialists, veteran English language instructors, senior IT experts, and professional calligraphers committed to interactive, student-centered coaching. Explore our dedicated Teachers page to view complete faculty bios.',
  },
  {
    keywords: [
      'certificate',
      'certification',
      'recognized',
      'diploma verified',
    ],
    response:
      'Yes! Students completing our English language levels, computer courses, IT diplomas, or graphic design tracks receive an officially verified Certificate of Completion from SPNW Educational Palace based on attendance and evaluation criteria.',
  },
];
