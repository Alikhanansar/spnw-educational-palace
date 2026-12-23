import { Course } from '@/types';

export const coursesData: Course[] = [
  {
    id: 'mdcat-prep',
    title: 'MDCAT Intensive Preparation Program',
    code: 'MDC-501',
    category: 'Entry Test',
    tagline: 'Comprehensive medical entrance test preparation tailored to PMDC standards.',
    description: 'A focused, high-yield program covering Biology, Chemistry, Physics, English, and Logical Reasoning. Includes 45+ full-length simulation tests, analytical past-paper discussions, and individualized doubt-clearing sessions.',
    duration: '14 Weeks (Accelerated & Regular Batches)',
    timing: 'Morning: 08:30 AM – 01:30 PM | Evening: 03:00 PM – 07:00 PM',
    sessionsPerWeek: 6,
    instructorName: 'Dr. Fatima Zehra & Senior Medical Board Faculty',
    instructorRole: 'Head of Pre-Medical Studies & MDCAT Lead',
    highlights: [
      'High-yield unit-wise MCQ drills based on PMDC national syllabus',
      'Daily 30-minute diagnostic tests with immediate error analysis',
      'Extensive coverage of numerical problem-solving in Physics & Chemistry',
      'Full-length simulation exams mirroring real test conditions'
    ],
    curriculum: [
      'Cell Biology, Genetics, Human Physiology & Molecular Mechanisms',
      'Physical, Organic & Inorganic Chemistry Reaction Pathways',
      'Mechanics, Electromagnetism, Nuclear Physics & Optics Applications',
      'Logical Reasoning, Pattern Recognition & High-Frequency Academic Vocabulary'
    ],
    targetAudience: 'Pre-Medical F.Sc 2nd Year students and repeaters aiming for public & private medical colleges.',
    featured: true,
  },
  {
    id: 'ecat-prep',
    title: 'ECAT & Engineering University Entrance Test',
    code: 'ECT-402',
    category: 'Entry Test',
    tagline: 'Strategic training for UET Peshawar, NUST, GIKI, and FAST engineering admissions.',
    description: 'Designed specifically for students aspiring to crack premier engineering entrance examinations. Focuses deeply on advanced calculus, vector algebra, kinematics, thermodynamic equations, and analytical test strategies.',
    duration: '12 Weeks',
    timing: 'Evening: 03:30 PM – 07:30 PM',
    sessionsPerWeek: 5,
    instructorName: 'Engr. Bilal Ahmad Shinwari',
    instructorRole: 'Lead Instructor for Advanced Mathematics & Engineering Prep',
    highlights: [
      'Calculus and advanced mathematics short-cut techniques',
      'Speed-accuracy optimization for 100-minute test constraints',
      'Past 10 years papers breakdown of UET, NUST (NET), and GIKI',
      'Weekly computer-based mock testing mimicking actual admission portals'
    ],
    curriculum: [
      'Functions, Limits, Differential & Integral Calculus',
      'Vectors, Matrices, Trigonometry & Analytic Geometry',
      'Newtonian Mechanics, Thermodynamics, Waves & Electromagnetism',
      'Applied Analytical Reasoning and Quantitative Problem Solving'
    ],
    targetAudience: 'Pre-Engineering and ICS students aiming for top tier engineering institutions.',
    featured: true,
  },
  {
    id: 'fsc-pre-medical',
    title: 'F.Sc Pre-Medical Academic Coaching (Part I & II)',
    code: 'FSC-MED',
    category: 'Intermediate (F.Sc)',
    tagline: 'Exhaustive syllabus coverage for BISE Peshawar and Federal Board examinations.',
    description: 'Rigorous year-round academic support covering Biology, Physics, Chemistry, and English. Emphasizes clean conceptual understanding, precise board paper presentation, and practical lab demonstration to secure top board positions.',
    duration: 'Full Academic Year / Session Batches',
    timing: 'Evening Shift: 02:30 PM – 06:30 PM',
    sessionsPerWeek: 6,
    instructorName: 'Prof. Dr. Muhammad Tariq Khan & Team',
    instructorRole: 'Senior Faculty Panel',
    highlights: [
      'Complete alignment with Khyber Pakhtunkhwa & Federal Board curricula',
      'Board-style subjective paper solving techniques & diagram drawing mastery',
      'Weekly chapter-wise tests with detailed evaluator grading comments',
      'Hands-on experimental verification in the academy science lab'
    ],
    curriculum: [
      'Comprehensive Biology (Botany & Zoology theoretical & practical units)',
      'Theoretical & Applied Physics with structured numerical sets',
      'Inorganic, Organic, and Analytical Chemistry concepts & equations',
      'English Compulsory grammar, essays, comprehension, and board review'
    ],
    targetAudience: '11th and 12th grade pre-medical students enrolled in BISE Peshawar or FBISE.',
    featured: true,
  },
  {
    id: 'fsc-pre-engineering',
    title: 'F.Sc Pre-Engineering Academic Coaching (Part I & II)',
    code: 'FSC-ENG',
    category: 'Intermediate (F.Sc)',
    tagline: 'Master foundational mathematics, physics, and chemistry for peak board scores.',
    description: 'Structured tuition combining thorough theoretical exposition with daily homework accountability and periodic assessments, preparing students both for high marks in board exams and seamless transition to entry tests.',
    duration: 'Full Academic Year',
    timing: 'Evening Shift: 02:30 PM – 06:30 PM',
    sessionsPerWeek: 6,
    instructorName: 'Engr. Bilal Ahmad Shinwari & Prof. Farooq Khattak',
    instructorRole: 'Academic Chairs for Math & Physical Sciences',
    highlights: [
      'Step-by-step mathematical theorem derivations and problem sets',
      'Physics problem sets with conceptual illustrations',
      'Systematic chapter revision batches prior to board exams',
      'Bi-weekly performance tracking delivered directly to parents'
    ],
    curriculum: [
      'Algebra, Trigonometry, Analytic Geometry & Advanced Calculus',
      'Classical Mechanics, Electricity, Magnetism & Wave Mechanics',
      'Chemical Energetics, Periodic Trends, Organic Reactions & Stoichiometry',
      'Structured Board Exam Preparation and Answer Paper Structuring'
    ],
    targetAudience: 'Intermediate students pursuing engineering streams under BISE Peshawar or FBISE.',
    featured: false,
  },
  {
    id: 'matric-science',
    title: 'Matriculation Science (9th & 10th Grades)',
    code: 'SSC-SCI',
    category: 'Matriculation',
    tagline: 'Building unbreakable foundations in STEM disciplines for secondary students.',
    description: 'An essential foundation program providing structured tutoring in Physics, Chemistry, Biology, Mathematics, and English. Develops strong study discipline, conceptual clarity, and confident exam technique early.',
    duration: 'Full Academic Year',
    timing: 'Afternoon: 03:00 PM – 06:00 PM',
    sessionsPerWeek: 6,
    instructorName: 'Senior Secondary Faculty Team',
    instructorRole: 'Matriculation Subject Specialists',
    highlights: [
      'Focus on core scientific definitions, formulas, and fundamental laws',
      'Daily practice questions and regular spelling/formula quizzes',
      'Past 5-year board paper synthesis for Peshawar and Mardan boards',
      'Friendly, supportive mentor environment encouraging student questions'
    ],
    curriculum: [
      'General & Modern Physics Basics (Motion, Forces, Thermal, Electricity)',
      'Introductory Chemistry (Atomic Structure, Bonding, Solutions, Acids & Bases)',
      'Fundamentals of Biology & Living Organisms (Cell structure, Nutrition, Transport)',
      'Mathematics (Algebra, Matrices, Logarithms, Geometry & Statistics)'
    ],
    targetAudience: 'Secondary school students (Class 9 & 10) preparing for Board examinations.',
    featured: false,
  },
  {
    id: 'ielts-english-mastery',
    title: 'IELTS Academic & Professional English Proficiency',
    code: 'ENG-300',
    category: 'Language & Skills',
    tagline: 'Certified English language enhancement for international study and career growth.',
    description: 'Delivered by experienced language trainers, this course provides comprehensive preparation for IELTS Academic/General training alongside practical spoken and written communication for students preparing for study abroad or professional roles.',
    duration: '8 Weeks',
    timing: 'Flexible Batches (Morning & Evening slots available)',
    sessionsPerWeek: 4,
    instructorName: 'Ms. Sana Rahman',
    instructorRole: 'Language Specialist & IELTS Master Trainer',
    highlights: [
      'Targeted practice in all 4 modules: Listening, Reading, Writing, Speaking',
      'One-on-one speaking interview simulations with diagnostic feedback',
      'Academic essay and graph analysis writing workshops with detailed marking',
      'Accent neutrality, lexical resource expansion, and grammatical accuracy'
    ],
    curriculum: [
      'Academic Writing Task 1 (Charts, Maps, Processes) & Task 2 (Discursive Essays)',
      'Speed Reading techniques: Skimming, Scanning & Inference questions',
      'Listening strategies for British, Australian & North American audio accents',
      'Fluency, pronunciation, and coherent conversational speaking drills'
    ],
    targetAudience: 'College graduates, aspiring international students, doctors, and professionals.',
    featured: true,
  },
  {
    id: 'python-cs-foundations',
    title: 'Modern Computing & Python Programming Foundations',
    code: 'CS-201',
    category: 'Computer Science',
    tagline: 'Practical programming fundamentals, data structures, and computational thinking.',
    description: 'Hands-on practical training designed to give intermediate and college students real software problem-solving capabilities. Covers Python from syntax to algorithms, automation scripts, and introduction to modern web technologies.',
    duration: '10 Weeks',
    timing: 'Weekend / Evening Batches: 05:00 PM – 07:00 PM',
    sessionsPerWeek: 3,
    instructorName: 'Engr. Hamza Durrani',
    instructorRole: 'Senior Computer Scientist & Software Mentor',
    highlights: [
      '100% lab-based interactive coding on individual workstations',
      'Build real-world console and automation projects from week 3',
      'Understand data structures (Lists, Dictionaries, Sets, Tuples) thoroughly',
      'Capstone portfolio project and certificate of verified completion'
    ],
    curriculum: [
      'Programming Paradigms, Variables, Control Flow & Functions',
      'Object-Oriented Programming (Classes, Inheritance, Polymorphism)',
      'File Handling, API Interaction & Basic Data Manipulation',
      'Introduction to Git version control and collaborative programming'
    ],
    targetAudience: 'Pre-Engineering, ICS, and university students seeking practical coding skills.',
    featured: false,
  }
];
