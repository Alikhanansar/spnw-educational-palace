// =========================================================================
// SPNW EDUCATIONAL PALACE — OFFICIAL COURSES & PROGRAMMES DATA
// All official names, descriptions, learning outcomes, and categories preserved
// Covering all 8 Main Educational Programme Areas
// =========================================================================

export interface CourseItem {
  id: string;
  name: string;
  subtitle?: string;
  category?: string;
  shortSummary: string;
  fullDescription: string;
  learningOutcomes?: string[];
  practiceAreas?: string[];
  benefits?: string[];
  versions?: string[];
  audienceNote?: string;
  image?: string;
  imageAlt?: string;
  fallbackImage?: string;
  iconName: string;
}

export interface ProgrammeCategory {
  id: string;
  title: string;
  badge: string;
  introduction: string;
  courses: CourseItem[];
}

// -------------------------------------------------------------------------
// EIGHT MAIN EDUCATIONAL PROGRAMME AREAS (For Section 2 Showcase)
// -------------------------------------------------------------------------
export interface MainProgrammeArea {
  id: string;
  areaNumber: number;
  title: string;
  badge: string;
  shortDescription: string;
  courseCount: string;
  image: string;
  sectionId: string;
  iconName: string;
}

export const eightMainProgrammeAreas: MainProgrammeArea[] = [
  {
    id: 'area-english',
    areaNumber: 1,
    title: 'English Language Education',
    badge: 'Foundation to Mastery',
    shortDescription:
      'A progressive pathway from Blue Beginner through C2 and specialized advanced courses in conversation, grammar, and pronunciation.',
    courseCount: '10 Courses',
    image: '/images/courses/english couses imag/course_perspective_one.jpeg',
    sectionId: 'section-english-language',
    iconName: 'book',
  },
  {
    id: 'area-exams',
    areaNumber: 2,
    title: 'International English Examination Preparation',
    badge: 'Global Testing',
    shortDescription:
      'Rigorous preparation for IELTS, PTE, Duolingo, LanguageCert, Oxford ELLT, TOEFL, Cambridge, and OET examinations.',
    courseCount: '8 Exam Tracks',
    image: '/images/courses/english couses imag/IELTS — International English Language Testing System.webp',
    sectionId: 'section-examination-preparation',
    iconName: 'globe',
  },
  {
    id: 'area-computer-it',
    areaNumber: 3,
    title: 'Computer & Information Technology',
    badge: 'Office & IT Diplomas',
    shortDescription:
      'Basic computer literacy, Windows, touch-typing, Microsoft Office applications, and accredited IT diploma programs.',
    courseCount: '13 Programmes',
    image: '/images/courses/compter images/Computer course.jpeg',
    sectionId: 'section-computer-it',
    iconName: 'screen',
  },
  {
    id: 'area-graphic-multimedia',
    areaNumber: 4,
    title: 'Graphic Designing and Multimedia',
    badge: 'Creative Arts & Media',
    shortDescription:
      'Professional visual design, photo retouching, vector graphics, branding, and video production with modern industry software.',
    courseCount: '7 Creative Tracks',
    image: '/images/courses/compter images/coreldraw.webp',
    sectionId: 'section-graphic-designing',
    iconName: 'palette',
  },
  {
    id: 'area-web-programming',
    areaNumber: 5,
    title: 'Web Development and Programming',
    badge: 'Code & Software',
    shortDescription:
      'Frontend web development, responsive design, JavaScript, Python programming, WordPress CMS, and relational database systems.',
    courseCount: '6 Tech Courses',
    image: '/images/courses/compter images/Computer course.jpeg',
    sectionId: 'section-web-development',
    iconName: 'code',
  },
  {
    id: 'area-digital-skills',
    areaNumber: 6,
    title: 'Digital Skills & Freelancing',
    badge: 'Digital Economy',
    shortDescription:
      'Online client acquisition, freelancing marketplaces, social media marketing, SEO optimization, e-commerce, and practical AI tools.',
    courseCount: '6 Modern Skills',
    image: '/images/courses/digital-marketing.webp',
    sectionId: 'section-digital-skills',
    iconName: 'briefcase',
  },
  {
    id: 'area-calligraphy',
    areaNumber: 7,
    title: 'Calligraphy and Handwriting',
    badge: 'Fine Penmanship',
    shortDescription:
      'English and Urdu handwriting improvement, Nastaliq calligraphy, cursive writing, and creative lettering for neatness and artistic expression.',
    courseCount: '7 Art Tracks',
    image: '/images/courses/compter images/English calligraphy.webp',
    sectionId: 'section-calligraphy-handwriting',
    iconName: 'pentool',
  },
  {
    id: 'area-tuition',
    areaNumber: 8,
    title: 'Tuition Classes',
    badge: 'Academic Foundation',
    shortDescription:
      'Quality coaching designed to strengthen students\' academic foundations and improve understanding of school subjects through concept-based learning.',
    courseCount: 'Concept Coaching',
    image: '/images/courses/compter images/Tuition Classes.webp',
    sectionId: 'section-tuition-classes',
    iconName: 'cap',
  },
];

// -------------------------------------------------------------------------
// 1. ENGLISH LANGUAGE PROGRAMMES DATA
// -------------------------------------------------------------------------
export const englishProgrammesData: {
  id: string;
  sectionTitle: string;
  mainIntroduction: string[];
  categories: ProgrammeCategory[];
} = {
  id: 'english-language-programmes',
  sectionTitle: 'ENGLISH LANGUAGE EDUCATION',
  mainIntroduction: [
    'At SPNW Educational Palace, we offer a comprehensive and progressive English language learning programme designed to help students develop their language abilities from the beginner stage to advanced proficiency. Our programme is divided into three major categories: Beginner, Intermediate, and Advanced, providing a clear learning pathway for students with different levels of English language knowledge and experience.',
    'We believe that learning English is not simply about memorizing words or understanding grammatical rules; it is about developing the ability to understand, express, communicate, and interact confidently in different situations. Therefore, our courses are designed to help students gradually overcome hesitation, improve their communication abilities, strengthen their language confidence, and become effective users of English.',
    'Each level is carefully structured to support students\' progress according to their existing abilities. As students move from one level to the next, they gain greater confidence, independence, fluency, and accuracy. Our ultimate aim is to prepare learners to use English effectively in their personal, academic, social, and professional lives.',
  ],
  categories: [
    {
      id: 'beginner-level',
      title: 'A. BEGINNER-LEVEL CLASSES',
      badge: 'Category A • Foundation Tier',
      introduction:
        'This level is designed for learners with little or no English knowledge, or those who have limited knowledge but lack confidence. It provides supportive and structured learning to develop familiarity, confidence, participation, and a positive attitude towards learning English.',
      courses: [
        {
          id: 'spnw-blue-beginner',
          name: '1. SPNW Series Blue Beginner — Foundation Stage',
          subtitle: 'Foundation Stage',
          category: 'Beginner-Level',
          shortSummary:
            'For learners with no or very limited English knowledge. Helps students overcome fear and hesitation, develop everyday communication, begin expressing themselves, participate in classroom activities, and understand simple messages.',
          fullDescription:
            'The starting point for learners with no or very limited English knowledge. It provides their first meaningful classroom experience, helping them overcome fear and hesitation, develop everyday communication skills, begin expressing themselves, participate in classroom activities, and understand simple messages. It builds basic familiarity and prepares learners for subsequent levels.',
          image: '/images/courses/english couses imag/spnw series beginner.jpeg',
          imageAlt: 'SPNW Series Blue Beginner course logo with an open book and light bulb',
          iconName: 'cap',
        },
        {
          id: 'spnw-series-a1',
          name: '2. SPNW Series A1 — Elementary Foundation',
          subtitle: 'Elementary Foundation',
          category: 'Beginner-Level',
          shortSummary:
            'For learners with basic familiarity with English. Develops understanding of simple communication, personal information, basic ideas, and everyday interactions. Helps learners move beyond memorized expressions and use English more independently.',
          fullDescription:
            'For learners with basic familiarity with English. Students develop the ability to understand simple communication, personal information, basic ideas, and everyday interactions. They move beyond memorized expressions, strengthen their foundation, and begin using English in familiar situations with greater independence.',
          image: '/images/courses/english couses imag/A1 spnw series.jpeg',
          imageAlt: 'SPNW Series A1 course image',
          iconName: 'book',
        },
        {
          id: 'spnw-series-a2',
          name: '3. SPNW Series A2 — Elementary Development',
          subtitle: 'Elementary Development',
          category: 'Beginner-Level',
          shortSummary:
            'For learners with basic English skills who want greater independence. Develops communication in familiar situations, expression of thoughts, experiences, preferences, and needs, and participation in longer conversations.',
          fullDescription:
            'For learners who already have basic English skills and want to develop greater independence. Students learn to communicate in familiar situations, express thoughts, experiences, preferences, and needs, participate in longer conversations, and connect ideas. The course develops routine communication skills, confidence, and independence.',
          image: '/images/courses/english couses imag/A2 spnw series.jpeg',
          imageAlt: 'SPNW Series A2 course image',
          iconName: 'sparkles',
        },
      ],
    },
    {
      id: 'intermediate-level',
      title: 'B. INTERMEDIATE-LEVEL CLASSES',
      badge: 'Category B • Fluency & Independence',
      introduction:
        'This level is for learners who have developed a reasonable foundation in English and want to achieve greater fluency, independence, and communication ability. Students work with a wider range of situations, express opinions, ideas, and experiences, and develop their ability to participate in discussions and communicate in academic, professional, and social contexts.',
      courses: [
        {
          id: 'spnw-series-b1',
          name: '4. SPNW Series B1 — Intermediate Stage',
          subtitle: 'Intermediate Stage',
          category: 'Intermediate-Level',
          shortSummary:
            'Develops independent English use, natural conversations, detailed descriptions of experiences, expression of opinions, and communication in wider social and academic contexts.',
          fullDescription:
            'A transition towards independent English use. Students develop the ability to participate in natural conversations, describe experiences in detail, express opinions, and communicate across a wider range of social and academic contexts.',
          image: '/images/courses/english couses imag/B1 spnw series.jpeg',
          imageAlt: 'SPNW Series B1 course image',
          iconName: 'compass',
        },
        {
          id: 'spnw-series-b2',
          name: '5. SPNW Series B2 — Upper-Intermediate Stage',
          subtitle: 'Upper-Intermediate Stage',
          category: 'Intermediate-Level',
          shortSummary:
            'Develops stronger English command, fluency, accuracy, and confidence. Includes a wider range of subjects, detailed information, complex ideas, extended discussions, and preparation for advanced studies and professional opportunities.',
          fullDescription:
            'Designed to develop a stronger command of English, with improved fluency, accuracy, and confidence. Students explore a wide range of subjects, communicate detailed information, express complex ideas, and participate in extended discussions. It also provides a foundation for advanced studies, international examinations, higher education, and professional opportunities.',
          image: '/images/courses/english couses imag/B2 spnw series.jpeg',
          imageAlt: 'SPNW Series B2 course image',
          iconName: 'award',
        },
      ],
    },
    {
      id: 'advanced-level',
      title: 'C. ADVANCED-LEVEL CLASSES',
      badge: 'Category C • High Proficiency',
      introduction:
        'This level is designed for learners who already have a strong foundation and want to refine their fluency, accuracy, confidence, and communication abilities.',
      courses: [
        {
          id: 'spnw-series-c1',
          name: '6. SPNW Series C1 — Advanced Stage',
          subtitle: 'Advanced Stage',
          category: 'Advanced-Level',
          shortSummary:
            'Develops higher proficiency and independent communication. Covers complex ideas, detailed discussions, academic, professional, and social contexts, and adaptation of language according to purpose and context.',
          fullDescription:
            'Develops higher English proficiency and the ability to communicate confidently and independently. Students learn to express complex ideas, participate in detailed discussions, and communicate effectively in academic, professional, and social situations. The programme focuses on challenging spoken and written English and helps learners adapt their language according to purpose and context.',
          learningOutcomes: [
            'Fluent and spontaneous communication.',
            'Understanding complex texts and discussions.',
            'Expressing detailed ideas.',
            'Handling demanding communication situations.',
          ],
          image: '/images/courses/english couses imag/spnw series C1.jpeg',
          imageAlt: 'SPNW Series C1 course logo with an open book and light bulb',
          iconName: 'shield',
        },
        {
          id: 'spnw-series-c2',
          name: '7. SPNW Series C2 — Proficiency Stage',
          subtitle: 'Proficiency Stage',
          category: 'Advanced-Level',
          shortSummary:
            'The highest stage of the general English programme. Develops exceptional fluency, precision, flexibility, and advanced command of English.',
          fullDescription:
            'The highest stage of the general English programme. It develops advanced command, exceptional fluency, precision, and flexibility. Students learn to understand virtually all spoken and written English, recognize subtle meanings, and understand tone, style, and context.',
          learningOutcomes: [
            'Understanding almost everything heard or read.',
            'Summarizing complex information.',
            'Expressing ideas fluently and precisely.',
            'Communicating effectively in academic, professional, and social contexts.',
          ],
          image: '/images/courses/english couses imag/spnw series C2.jpeg',
          imageAlt: 'SPNW Series C2 course logo with an open book and stars',
          iconName: 'check',
        },
      ],
    },
    {
      id: 'upper-advanced-level',
      title: 'D. UPPER ADVANCED-LEVEL CLASSES',
      badge: 'Category D • Specialized Mastery',
      introduction:
        'This programme is designed for high-proficiency learners who want specialized training in communication, grammar, pronunciation, and confidence.',
      courses: [
        {
          id: 'special-conversation',
          name: '8. Special Conversation',
          subtitle: 'Upper Advanced Specialisation',
          category: 'Upper Advanced-Level',
          shortSummary:
            'Focuses on spontaneous speaking, fluency, confidence, real-life communication, discussions, debates, presentations, interviews, professional interactions, and active listening.',
          fullDescription:
            'Focuses on spontaneous speaking, fluency, confidence, and real-life communication. Students practise discussions, debates, presentations, interviews, professional interactions, and active listening.',
          practiceAreas: [
            'Discussions',
            'Debates',
            'Presentations',
            'Interviews',
            'Professional interactions',
            'Active listening',
          ],
          learningOutcomes: [
            'Fluent and confident speaking.',
            'Spontaneous expression.',
            'Extended discussions.',
            'Persuasive presentations.',
            'Comfortable communication.',
          ],
          image: '/images/courses/english couses imag/Special Conversation.jpeg',
          imageAlt: 'Special Conversation course logo with an open book and stars',
          iconName: 'volume',
        },
        {
          id: 'special-grammar',
          name: '9. Special Grammar',
          subtitle: 'Upper Advanced Specialisation',
          category: 'Upper Advanced-Level',
          shortSummary:
            'Develops comprehensive grammatical understanding, language analysis, grammatical structures, sentence construction, and accuracy in spoken and written English.',
          fullDescription:
            'Develops a deep and comprehensive understanding of English grammar. Students learn to analyze language, understand grammatical relationships and structures, improve spoken and written accuracy, eliminate persistent errors, and construct sentences effectively. It is useful for learners preparing for teaching, academic, competitive, and professional purposes.',
          audienceNote:
            'It is useful for learners preparing for teaching, academic, competitive, and professional purposes.',
          learningOutcomes: [
            'Advanced grammatical competence.',
            'Sophisticated and accurate sentences.',
            'Recognition and correction of errors.',
            'Confident grammar application.',
          ],
          image: '/images/courses/english couses imag/Special Grammars.jpeg',
          imageAlt: 'Special Grammar course title image',
          iconName: 'pentool',
        },
        {
          id: 'special-pronunciation',
          name: '10. Special Pronunciation',
          subtitle: 'Upper Advanced Specialisation',
          category: 'Upper Advanced-Level',
          shortSummary:
            'Focuses on the English sound system, sound production, clarity, naturalness, sound patterns, and differences between written and spoken English.',
          fullDescription:
            'Focuses on the English sound system, sound production, clarity, and naturalness. Students explore sound patterns, differences between written and spoken English, and techniques for improving intelligibility. It is particularly useful for teachers, public speakers, and learners interested in international communication.',
          audienceNote:
            'It is particularly useful for teachers, public speakers, and learners interested in international communication.',
          learningOutcomes: [
            'Clearer and more accurate pronunciation.',
            'Better speech intelligibility.',
            'Awareness of English sound patterns.',
            'Greater speaking confidence.',
          ],
          image: '/images/courses/english couses imag/special Pronunciation.jpeg',
          imageAlt: 'Special Pronunciation course logo with an open book and stars',
          iconName: 'mic',
        },
      ],
    },
  ],
};

// -------------------------------------------------------------------------
// 2. INTERNATIONAL ENGLISH EXAMINATION PREPARATION DATA (8 Programmes)
// -------------------------------------------------------------------------
export interface ExamPreparationItem {
  id: string;
  name: string;
  code: string;
  badge: string;
  description: string;
  versions?: string[];
  image: string;
  imageAlt?: string;
}

export const internationalExamsData = {
  sectionTitle: 'EXAMINATIONS WE PREPARE STUDENTS FOR',
  introduction:
    'We provide targeted, result-oriented preparation for globally recognized English examinations required for international higher education, university admissions, and immigration.',
  exams: [
    {
      id: 'ielts',
      name: '1. IELTS — International English Language Testing System',
      code: 'IELTS',
      badge: 'Global Benchmark',
      description:
        'IELTS is one of the world\'s most widely recognized English language proficiency examinations. It is commonly required for international university admissions, professional registration, employment, and immigration purposes. At SPNW, IELTS preparation helps students understand the examination format, improve their performance in all four language skills, and develop effective strategies for achieving their target band scores.',
      versions: ['IELTS Academic', 'IELTS General Training', 'IELTS for UKVI'],
      image: '/images/courses/compter images/Courses3.jpeg',
      imageAlt: 'British Council IELTS preparation',
    },
    {
      id: 'pte',
      name: '2. PTE — Pearson Test of English',
      code: 'PTE',
      badge: 'Computer-Based Testing',
      description:
        'PTE is a computer-based English language proficiency examination developed by Pearson. It is widely used for university admissions and other purposes where the examination is accepted. Preparation helps students become familiar with the computer-based examination environment, understand question types, improve language performance, and develop effective techniques for completing tasks within the given time.',
      image: '/images/courses/compter images/pte.webp',
      imageAlt: 'Computer-based PTE examination preparation workstation with listening and speaking waveform interface and boom-microphone headset',
    },
    {
      id: 'det',
      name: '3. Duolingo English Test (DET)',
      code: 'DET',
      badge: 'Online Examination',
      description:
        'An online English language proficiency examination accepted by many educational institutions around the world. Preparation familiarizes students with the online examination format, adaptive testing approach, and question types. Students work on improving reading, writing, listening, and speaking while developing examination confidence and strategies.',
      image: '/images/courses/compter images/Course5.jpeg',
    },
    {
      id: 'languagecert',
      name: '4. LanguageCert International ESOL',
      code: 'LanguageCert',
      badge: 'CEFR A1–C2 Standard',
      description:
        'An internationally recognized English language qualification assessing English proficiency from A1 to C2 according to the Common European Framework of Reference for Languages (CEFR). Preparation helps candidates understand examination requirements, strengthen their English language abilities, and prepare for Listening, Reading, Writing, and Speaking.',
      image: '/images/courses/compter images/course2.jpeg',
    },
    {
      id: 'oxford-ellt',
      name: '5. Oxford ELLT — Oxford English Language Level Test',
      code: 'Oxford ELLT',
      badge: 'University Admission Test',
      description:
        'An English language proficiency examination developed by Oxford International Digital Institute. It is primarily designed for international students seeking admission to participating universities and higher education institutions. Preparation helps students become familiar with the examination structure, improve academic English skills, and demonstrate their language proficiency effectively.',
      image: '/images/courses/compter images/Courses4.jpeg',
    },
    {
      id: 'toefl',
      name: '6. TOEFL — Test of English as a Foreign Language',
      code: 'TOEFL iBT',
      badge: 'Academic Admissions',
      description:
        'A widely recognized English language proficiency examination commonly required for university admissions worldwide, especially in North America. SPNW preparation covers the Internet-Based Test format, academic reading, listening, structured speaking tasks, and integrated essay writing.',
      image: '/images/courses/compter images/ielts.webp',
    },
    {
      id: 'cambridge',
      name: '7. Cambridge English Qualifications',
      code: 'Cambridge',
      badge: 'B2 • C1 • C2 Qualifications',
      description:
        'Internationally prestigious qualifications assessing English proficiency according to the CEFR. SPNW provides rigorous preparation for Cambridge B2 First, C1 Advanced, and C2 Proficiency, focusing on deep linguistic accuracy, comprehension, and practical communication.',
      versions: ['B2 First', 'C1 Advanced', 'C2 Proficiency'],
      image: '/images/courses/english couses imag/course_perspective_one.jpeg',
    },
    {
      id: 'oet',
      name: '8. OET — Occupational English Test',
      code: 'OET',
      badge: 'Healthcare Professionals',
      description:
        'An international English language test designed specifically for healthcare professionals—including doctors, nurses, and allied medical specialists. Preparation focuses on real-world medical consultations, clinical case note summaries, patient communication, and professional referral writing.',
      image: '/images/courses/compter images/ielts.webp',
      imageAlt: 'IELTS examination preparation study desk',
    },
  ],
  preparationApproach: {
    title: 'OUR PREPARATION APPROACH',
    subtitle: 'A proven, rigorous methodology developed by experienced language trainers.',
    points: [
      'Development of Listening, Reading, Writing, and Speaking skills.',
      'Familiarization with examination formats and question types.',
      'Practice through examination-style tasks and mock tests.',
      'Improvement of vocabulary, grammar, fluency, and accuracy.',
      'Time-management techniques and effective test-taking strategies.',
      'Identification of individual weaknesses and guidance for improvement.',
      'Building confidence to perform effectively under examination conditions.',
    ],
    goal:
      'Our goal is to equip students with the English language proficiency, examination knowledge, and confidence they need to pursue their academic, professional, and international goals.',
    disclaimer:
      'SPNW Educational Palace provides preparatory training, test format familiarization, and mock examination coaching. SPNW does not claim to be an official examination administration centre nor does it guarantee examination band scores or outcomes.',
  },
};

// -------------------------------------------------------------------------
// 3. COMPUTER AND INFORMATION TECHNOLOGY EDUCATION DATA
// (Basic Computer, Microsoft Office, IT Diplomas)
// -------------------------------------------------------------------------
export const computerEducationData = {
  sectionTitle: 'COMPUTER & INFORMATION TECHNOLOGY EDUCATION',
  badge: 'Foundations, Office Suite & Career Diplomas',
  introduction:
    'At SPNW Educational Palace, we offer comprehensive computer and information technology courses designed to develop students\' digital knowledge and practical computer skills. From essential operating system literacy to advanced office automation and accredited diploma programs, our courses prepare learners for academic excellence and workplace productivity.',
  posterImage: '/images/courses/compter images/Course5.jpeg',
  exploreHeading: 'Explore Our Computer Courses',
  basicComputer: {
    title: 'Basic Computer Courses',
    badge: 'Essential Foundations',
    image: '/images/courses/compter images/Computer course.jpeg',
    courses: [
      {
        id: 'ms-windows',
        name: 'MS Windows',
        category: 'Basic Computer Courses',
        shortSummary:
          'Introduce students to the Windows operating system, file and folder management, organizing data, installing and uninstalling applications, customizing system settings, essential tools, and everyday computer operations.',
        fullDescription:
          'Introduce students to the Windows operating system, file and folder management, organizing data, installing and uninstalling applications, customizing system settings, essential tools, and everyday computer operations.',
        image: '/images/courses/compter images/ms-windows.webp',
        imageAlt: 'Computer workstation displaying organized file folders, system settings, and desktop management for MS Windows training',
        iconName: 'screen',
      },
      {
        id: 'typing',
        name: 'Typing',
        category: 'Basic Computer Courses',
        shortSummary:
          'Develop typing speed, accuracy, finger positioning, keyboard familiarity, and proper typing techniques through regular practice.',
        fullDescription:
          'Develop typing speed, accuracy, finger positioning, keyboard familiarity, and proper typing techniques through regular practice.',
        benefits: [
          'Improved typing speed.',
          'Increased accuracy.',
          'Better productivity.',
          'Greater efficiency in office, academic, and data-entry tasks.',
        ],
        image: '/images/courses/compter images/typing.webp',
        imageAlt: 'Student hands in ergonomic touch-typing posture on a modern keyboard with typing progress display',
        iconName: 'laptop',
      },
    ],
  },
  msOffice: {
    title: 'Microsoft Office Courses',
    badge: 'Productivity & Workplace Applications',
    image: '/images/courses/compter images/office-automation.webp',
    introduction:
      'Develop practical skills for documents, information organization, calculations, presentations, databases, and everyday office responsibilities.',
    courses: [
      {
        id: 'ms-word',
        name: 'MS Word',
        category: 'Microsoft Office Courses',
        shortSummary:
          'Create, edit, format, and print professional documents, including letters, applications, reports, assignments, CVs, and certificates.',
        fullDescription:
          'Create, edit, format, and print professional documents, including letters, applications, reports, assignments, CVs, and certificates.',
        image: '/images/courses/compter images/ms-word.webp',
        imageAlt: 'Modern office desk with formatted document layout on monitor and printed portfolio pages for MS Word course',
        iconName: 'filetext',
      },
      {
        id: 'ms-excel-basic',
        name: 'MS Excel (Basic)',
        category: 'Microsoft Office Courses',
        shortSummary:
          'Learn spreadsheets, worksheets, cells, data entry, formatting, simple calculations, tables, and basic charts.',
        fullDescription:
          'Learn spreadsheets, worksheets, cells, data entry, formatting, simple calculations, tables, and basic charts.',
        image: '/images/courses/compter images/ms-excel-basic.webp',
        imageAlt: 'Workstation monitor displaying structured spreadsheet tables, bar chart, and pie chart for MS Excel Basic training',
        iconName: 'layers',
      },
      {
        id: 'ms-excel-formulas',
        name: 'MS Excel (Functions & Formulas)',
        category: 'Microsoft Office Courses',
        shortSummary:
          'Learn mathematical, logical, statistical, and other useful functions to automate calculations, prepare reports, summarize information, and improve data management.',
        fullDescription:
          'Learn mathematical, logical, statistical, and other useful functions to automate calculations, prepare reports, summarize information, and improve data management.',
        image: '/images/courses/compter images/ms-excel-formulas.webp',
        imageAlt: 'Ultrawide workstation showing spreadsheet formulas, KPI summary cards, and automated calculation dashboards',
        iconName: 'sparkles',
      },
      {
        id: 'ms-powerpoint',
        name: 'MS PowerPoint',
        category: 'Microsoft Office Courses',
        shortSummary:
          'Create professional presentations, organize content, insert pictures and charts, apply designs, use animations and transitions, and deliver engaging presentations.',
        fullDescription:
          'Create professional presentations, organize content, insert pictures and charts, apply designs, use animations and transitions, and deliver engaging presentations.',
        image: '/images/courses/compter images/ms-powerpoint.webp',
        imageAlt: 'Widescreen monitor displaying modern navy and gold presentation slide templates and charts for MS PowerPoint training',
        iconName: 'award',
      },
      {
        id: 'ms-access',
        name: 'MS Access',
        category: 'Microsoft Office Courses',
        shortSummary:
          'Learn database creation, tables, queries, forms, and reports for organizing and managing information.',
        fullDescription:
          'Learn database creation, tables, queries, forms, and reports for organizing and managing information.',
        image: '/images/courses/compter images/ms-access.webp',
        imageAlt: 'Desktop monitor displaying relational database tables, relationships, and record forms for MS Access course',
        iconName: 'database',
      },
      {
        id: 'ms-outlook',
        name: 'MS Outlook',
        category: 'Microsoft Office Courses',
        shortSummary:
          'Learn professional email communication, organizing messages, managing contacts, scheduling appointments, creating calendar events, and managing daily activities.',
        fullDescription:
          'Learn professional email communication, organizing messages, managing contacts, scheduling appointments, creating calendar events, and managing daily activities.',
        image: '/images/courses/compter images/ms-outlook.webp',
        imageAlt: 'Modern monitor displaying an organized inbox, weekly calendar grid, and contact organizer for MS Outlook training',
        iconName: 'compass',
      },
      {
        id: 'office-automation',
        name: 'Office Automation',
        category: 'Microsoft Office Courses',
        shortSummary:
          'Develop practical skills in document preparation, spreadsheets, presentations, email communication, record keeping, data organization, and administrative responsibilities.',
        fullDescription:
          'Develop practical skills in document preparation, spreadsheets, presentations, email communication, record keeping, data organization, and administrative responsibilities.',
        image: '/images/courses/compter images/office-automation.webp',
        imageAlt: 'Executive dual-screen workstation displaying integrated documents, charts, and schedules for Office Automation training',
        iconName: 'shield',
      },
    ],
  },
  itDiplomas: {
    title: 'IT Diploma Programs',
    badge: 'Career Diplomas & Certifications',
    image: '/images/courses/compter images/Computer course.jpeg',
    introduction:
      'Broader computer knowledge and practical IT skills for students, job seekers, and people interested in further studies or employment in computer-related fields.',
    courses: [
      {
        id: 'cit',
        name: 'CIT — Certificate in Information Technology',
        category: 'IT Diploma Programs',
        shortSummary:
          'Introduces essential computer knowledge, digital literacy, computer-operating skills, and commonly used IT applications.',
        fullDescription:
          'Introduces essential computer knowledge, digital literacy, computer-operating skills, and commonly used IT applications.',
        image: '/images/courses/compter images/cit.webp',
        imageAlt: 'Student learning computer operations, digital literacy, and office charts in a modern SPNW computer lab for CIT',
        iconName: 'award',
      },
      {
        id: 'dit',
        name: 'DIT — Diploma in Information Technology',
        category: 'IT Diploma Programs',
        shortSummary:
          'A comprehensive diploma programme covering broader IT knowledge. Depending on the programme syllabus, it may cover computer applications, office productivity, databases, programming fundamentals, networking, and other IT areas.',
        fullDescription:
          'A comprehensive diploma programme covering broader IT knowledge. Depending on the programme syllabus, it may cover computer applications, office productivity, databases, programming fundamentals, networking, and other IT areas.',
        image: '/images/courses/compter images/dit.webp',
        imageAlt: 'Dual-monitor IT training workstation displaying programming code and network architecture diagrams for DIT',
        iconName: 'cap',
      },
      {
        id: 'office-automation-diploma',
        name: 'Office Automation Diploma',
        category: 'IT Diploma Programs',
        shortSummary:
          'Develops skills in professional documents, spreadsheets, presentations, records, digital communication, and workplace productivity.',
        fullDescription:
          'Develops skills in professional documents, spreadsheets, presentations, records, digital communication, and workplace productivity.',
        image: '/images/courses/compter images/office-automation-diploma.webp',
        imageAlt: 'Administrative training workstation with ultrawide monitor showing report, spreadsheet charts, and weekly schedule beside a navy and gold diploma binder',
        iconName: 'shield',
      },
      {
        id: 'computer-applications-diploma',
        name: 'Computer Applications Diploma',
        category: 'IT Diploma Programs',
        shortSummary:
          'Develops practical skills in computer software applications for educational, administrative, and professional purposes.',
        fullDescription:
          'Develops practical skills in computer software applications for educational, administrative, and professional purposes.',
        image: '/images/courses/compter images/computer-applications-diploma.webp',
        imageAlt: 'Modern computer lab workstation displaying document layout and analytics windows beside a navy and gold study handbook',
        iconName: 'laptop',
      },
    ],
  },
  exploreGroups: [
    {
      id: 'basic-computer-courses',
      title: 'Basic Computer Courses',
      courses: [
        { id: 'ms-windows', name: 'MS Windows', category: 'Basic Computer Courses', shortSummary: 'Introduce students to the Windows operating system, file and folder management, organizing data, installing and uninstalling applications, customizing system settings, essential tools, and everyday computer operations.', fullDescription: 'Introduce students to the Windows operating system, file and folder management, organizing data, installing and uninstalling applications, customizing system settings, essential tools, and everyday computer operations.', image: '/images/courses/compter images/ms-windows.webp', iconName: 'screen' },
        { id: 'typing', name: 'Typing', category: 'Basic Computer Courses', shortSummary: 'Develop typing speed, accuracy, finger positioning, keyboard familiarity, and proper typing techniques through regular practice.', fullDescription: 'Develop typing speed, accuracy, finger positioning, keyboard familiarity, and proper typing techniques through regular practice.', benefits: ['Improved typing speed.', 'Increased accuracy.', 'Better productivity.', 'Greater efficiency in office, academic, and data-entry tasks.'], image: '/images/courses/compter images/typing.webp', iconName: 'laptop' },
      ],
    },
    {
      id: 'microsoft-office-courses',
      title: 'Microsoft Office Courses',
      courses: [
        { id: 'ms-word', name: 'MS Word', category: 'Microsoft Office Courses', shortSummary: 'Create, edit, format, and print professional documents, including letters, applications, reports, assignments, CVs, and certificates.', fullDescription: 'Create, edit, format, and print professional documents, including letters, applications, reports, assignments, CVs, and certificates.', image: '/images/courses/compter images/ms-word.webp', iconName: 'filetext' },
        { id: 'ms-excel-basic', name: 'MS Excel (Basic)', category: 'Microsoft Office Courses', shortSummary: 'Learn spreadsheets, worksheets, cells, data entry, formatting, simple calculations, tables, and basic charts.', fullDescription: 'Learn spreadsheets, worksheets, cells, data entry, formatting, simple calculations, tables, and basic charts.', image: '/images/courses/compter images/ms-excel-basic.webp', iconName: 'layers' },
        { id: 'ms-excel-formulas', name: 'MS Excel (Functions & Formulas)', category: 'Microsoft Office Courses', shortSummary: 'Learn mathematical, logical, statistical, and other useful functions to automate calculations, prepare reports, summarize information, and improve data management.', fullDescription: 'Learn mathematical, logical, statistical, and other useful functions to automate calculations, prepare reports, summarize information, and improve data management.', image: '/images/courses/compter images/ms-excel-formulas.webp', iconName: 'sparkles' },
        { id: 'ms-powerpoint', name: 'MS PowerPoint', category: 'Microsoft Office Courses', shortSummary: 'Create professional presentations, organize content, insert pictures and charts, apply designs, use animations and transitions, and deliver engaging presentations.', fullDescription: 'Create professional presentations, organize content, insert pictures and charts, apply designs, use animations and transitions, and deliver engaging presentations.', image: '/images/courses/compter images/ms-powerpoint.webp', iconName: 'award' },
        { id: 'ms-access', name: 'MS Access', category: 'Microsoft Office Courses', shortSummary: 'Learn database creation, tables, queries, forms, and reports for organizing and managing information.', fullDescription: 'Learn database creation, tables, queries, forms, and reports for organizing and managing information.', image: '/images/courses/compter images/ms-access.webp', iconName: 'database' },
        { id: 'ms-outlook', name: 'MS Outlook', category: 'Microsoft Office Courses', shortSummary: 'Learn professional email communication, organizing messages, managing contacts, scheduling appointments, creating calendar events, and managing daily activities.', fullDescription: 'Learn professional email communication, organizing messages, managing contacts, scheduling appointments, creating calendar events, and managing daily activities.', image: '/images/courses/compter images/ms-outlook.webp', iconName: 'compass' },
        { id: 'office-automation', name: 'Office Automation', category: 'Microsoft Office Courses', shortSummary: 'Develop practical skills in document preparation, spreadsheets, presentations, email communication, record keeping, data organization, and administrative responsibilities.', fullDescription: 'Develop practical skills in document preparation, spreadsheets, presentations, email communication, record keeping, data organization, and administrative responsibilities.', image: '/images/courses/compter images/office-automation.webp', iconName: 'shield' },
      ],
    },
    {
      id: 'graphic-designing-multimedia',
      title: 'Graphic Designing & Multimedia',
      courses: [
        { id: 'adobe-photoshop', name: 'Adobe Photoshop', category: 'Graphic Designing & Multimedia', shortSummary: 'Image editing and graphic design. Learn images, layers, selections, colours, text, effects, posters, banners, advertisements, and social media graphics.', fullDescription: 'Image editing and graphic design. Learn images, layers, selections, colours, text, effects, posters, banners, advertisements, and social media graphics.', image: '/images/courses/compter images/adobe-photoshop.webp', iconName: 'palette' },
        { id: 'adobe-illustrator', name: 'Adobe Illustrator', category: 'Graphic Designing & Multimedia', shortSummary: 'Vector graphics, scalable designs, logos, icons, illustrations, and business graphics.', fullDescription: 'Vector graphics, scalable designs, logos, icons, illustrations, and business graphics.', image: '/images/courses/compter images/adobe-illustrator.webp', iconName: 'pentool' },
        { id: 'coreldraw', name: 'CorelDRAW', category: 'Graphic Designing & Multimedia', shortSummary: 'Professional vector graphics for logos, brochures, business cards, flyers, banners, invitations, and printing-related designs.', fullDescription: 'Professional vector graphics for logos, brochures, business cards, flyers, banners, invitations, and printing-related designs.', image: '/images/courses/compter images/coreldraw.webp', iconName: 'palette' },
        { id: 'canva', name: 'Canva', category: 'Graphic Designing & Multimedia', shortSummary: 'Use templates and design tools to create social media posts, presentations, posters, certificates, invitations, flyers, and promotional materials.', fullDescription: 'Use templates and design tools to create social media posts, presentations, posters, certificates, invitations, flyers, and promotional materials.', image: '/images/courses/compter images/canva.webp', iconName: 'sparkles' },
        { id: 'video-editing', name: 'Video Editing', category: 'Graphic Designing & Multimedia', shortSummary: 'Learn cutting and joining clips, adding text, inserting audio, applying transitions, adjusting sequences, and preparing finished videos.', fullDescription: 'Learn cutting and joining clips, adding text, inserting audio, applying transitions, adjusting sequences, and preparing finished videos.', image: '/images/courses/compter images/video-editing.webp', iconName: 'screen' },
        { id: 'adobe-premiere-pro', name: 'Adobe Premiere Pro', category: 'Graphic Designing & Multimedia', shortSummary: 'Professional video editing, audio management, titles, transitions, effects, and exporting videos.', fullDescription: 'Professional video editing, audio management, titles, transitions, effects, and exporting videos.', image: '/images/courses/compter images/adobe-premiere-pro.webp', iconName: 'volume' },
        { id: 'photo-editing', name: 'Photo Editing', category: 'Graphic Designing & Multimedia', shortSummary: 'Improve photographs through brightness, contrast, colours, sharpness, backgrounds, retouching, and other visual adjustments.', fullDescription: 'Improve photographs through brightness, contrast, colours, sharpness, backgrounds, retouching, and other visual adjustments.', image: '/images/courses/compter images/photo-editing.webp', iconName: 'palette' },
      ],
    },
    {
      id: 'it-diploma-programs',
      title: 'IT Diploma Programs',
      courses: [
        { id: 'cit', name: 'CIT Certificate in Information Technology', category: 'IT Diploma Programs', shortSummary: 'Introduces essential computer knowledge, digital literacy, computer-operating skills, and commonly used IT applications.', fullDescription: 'Introduces essential computer knowledge, digital literacy, computer-operating skills, and commonly used IT applications.', image: '/images/courses/compter images/cit.webp', iconName: 'award' },
        { id: 'dit', name: 'DIT Diploma in Information Technology', category: 'IT Diploma Programs', shortSummary: 'A comprehensive diploma programme covering broader IT knowledge. Depending on the programme syllabus, it may cover computer applications, office productivity, databases, programming fundamentals, networking, and other IT areas.', fullDescription: 'A comprehensive diploma programme covering broader IT knowledge. Depending on the programme syllabus, it may cover computer applications, office productivity, databases, programming fundamentals, networking, and other IT areas.', image: '/images/courses/compter images/dit.webp', iconName: 'cap' },
        { id: 'office-automation-diploma', name: 'Office Automation Diploma', category: 'IT Diploma Programs', shortSummary: 'Develops skills in professional documents, spreadsheets, presentations, records, digital communication, and workplace productivity.', fullDescription: 'Develops skills in professional documents, spreadsheets, presentations, records, digital communication, and workplace productivity.', image: '/images/courses/compter images/office-automation-diploma.webp', iconName: 'shield' },
        { id: 'computer-applications-diploma', name: 'Computer Applications Diploma', category: 'IT Diploma Programs', shortSummary: 'Develops practical skills in computer software applications for educational, administrative, and professional purposes.', fullDescription: 'Develops practical skills in computer software applications for educational, administrative, and professional purposes.', image: '/images/courses/compter images/computer-applications-diploma.webp', iconName: 'laptop' },
      ],
    },
    {
      id: 'web-development-programming',
      title: 'Web Development & Programming',
      courses: [
        { id: 'html-css', name: 'HTML & CSS', category: 'Web Development & Programming', shortSummary: 'HTML provides webpage structure and content. CSS controls appearance, layout, colours, fonts, and visual design. Students learn to build webpage structures and attractive, responsive website layouts.', fullDescription: 'HTML (HyperText Markup Language): Provides webpage structure and content.\nCSS (Cascading Style Sheets): Controls appearance, layout, colours, fonts, and visual design.\nStudents learn to build webpage structures and attractive, responsive website layouts.', image: '/images/courses/compter images/html-css.webp', iconName: 'code' },
        { id: 'javascript', name: 'JavaScript', category: 'Web Development & Programming', shortSummary: 'Learn interactive and dynamic website development, user interactions, form validation, webpage content manipulation, and website functionality.', fullDescription: 'Learn interactive and dynamic website development, user interactions, form validation, webpage content manipulation, and website functionality.', image: '/images/courses/compter images/javascript.webp', iconName: 'code' },
        { id: 'python-programming', name: 'Python Programming', category: 'Web Development & Programming', shortSummary: 'Learn programming fundamentals, problem-solving, variables, data structures, functions, and simple programmes and applications.', fullDescription: 'Learn programming fundamentals, problem-solving, variables, data structures, functions, and simple programmes and applications.', image: '/images/courses/compter images/python-programming.webp', iconName: 'server' },
        { id: 'web-designing', name: 'Web Designing', category: 'Web Development & Programming', shortSummary: 'Learn webpage structure, visual appearance, navigation, responsive layouts, and user experience.', fullDescription: 'Learn webpage structure, visual appearance, navigation, responsive layouts, and user experience.', image: '/images/courses/compter images/web-designing.webp', iconName: 'palette' },
        { id: 'wordpress', name: 'WordPress', category: 'Web Development & Programming', shortSummary: 'Learn installation and configuration, themes, plugins, webpage creation, content publishing, and website management.', fullDescription: 'Learn installation and configuration, themes, plugins, webpage creation, content publishing, and website management.', image: '/images/courses/compter images/wordpress.webp', iconName: 'screen' },
        { id: 'database-management', name: 'Database Management', category: 'Web Development & Programming', shortSummary: 'Learn database structures, tables, records, queries, and systematic information organization, storage, retrieval, and management.', fullDescription: 'Learn database structures, tables, records, queries, and systematic information organization, storage, retrieval, and management.', image: '/images/courses/compter images/database-management.webp', iconName: 'database' },
      ],
    },
    {
      id: 'digital-skills-freelancing',
      title: 'Digital Skills & Freelancing',
      courses: [
        { id: 'freelancing', name: 'Freelancing', category: 'Digital Skills & Freelancing', shortSummary: 'Learn freelancing platforms, professional profiles, service descriptions, client communication, proposals, project management, and portfolio development.', fullDescription: 'Learn freelancing platforms, professional profiles, service descriptions, client communication, proposals, project management, and portfolio development.', image: '/images/courses/e-commerce.webp', imageAlt: 'Independent online seller managing products and orders from a laptop workspace', iconName: 'globe' },
        { id: 'digital-marketing', name: 'Digital Marketing', category: 'Digital Skills & Freelancing', shortSummary: 'Learn online advertising, content promotion, audience engagement, marketing strategies, and digital communication.', fullDescription: 'Learn online advertising, content promotion, audience engagement, marketing strategies, and digital communication.', image: '/images/courses/digital-marketing.webp', imageAlt: 'Digital marketing workspace with campaign analytics, advertising plans, and content tools across desktop and laptop screens', iconName: 'award' },
        { id: 'social-media-marketing', name: 'Social Media Marketing', category: 'Digital Skills & Freelancing', shortSummary: 'Learn social media content creation, post planning, audience understanding, page management, and promotional strategies for platforms such as Facebook, Instagram, and YouTube.', fullDescription: 'Learn social media content creation, post planning, audience understanding, page management, and promotional strategies for platforms such as Facebook, Instagram, and YouTube.', image: '/images/courses/digital-marketing.webp', imageAlt: 'Campaign planning workspace with performance dashboards, a content calendar, and digital promotion tools', iconName: 'volume' },
        { id: 'seo', name: 'SEO', category: 'Digital Skills & Freelancing', shortSummary: 'Learn keyword research, website optimization, content improvement, search visibility, and techniques for attracting relevant organic traffic.', fullDescription: 'Learn keyword research, website optimization, content improvement, search visibility, and techniques for attracting relevant organic traffic.', image: '/images/courses/seo.webp', imageAlt: 'SEO training workspace with keyword research boards, search analytics, and website performance dashboards', iconName: 'compass' },
        { id: 'e-commerce', name: 'E-commerce', category: 'Digital Skills & Freelancing', shortSummary: 'Learn online stores, product listings, digital transactions, customer communication, order management, and the fundamentals of online businesses.', fullDescription: 'Learn online stores, product listings, digital transactions, customer communication, order management, and the fundamentals of online businesses.', image: '/images/courses/e-commerce.webp', imageAlt: 'E-commerce workspace with an online product dashboard, parcels, and shipping supplies', iconName: 'shield' },
        { id: 'ai-tools', name: 'AI Tools', category: 'Digital Skills & Freelancing', shortSummary: 'Introduce practical AI applications for writing assistance, research, content creation, image generation, presentations, productivity, and everyday digital tasks. Also teach responsible use of AI tools and the importance of verifying AI-generated information.', fullDescription: 'Introduce practical AI applications for writing assistance, research, content creation, image generation, presentations, productivity, and everyday digital tasks.\n\nAlso teach responsible use of AI tools and the importance of verifying AI-generated information.', image: '/images/courses/ai-tools.webp', imageAlt: 'Artificial intelligence workstation displaying machine-learning diagrams, data dashboards, and code', iconName: 'sparkles' },
      ],
    },
  ],
  whyChoose: {
    title: 'WHY CHOOSE SPNW FOR COMPUTER EDUCATION?',
    introduction:
      'At SPNW Educational Palace, our objective is to help students develop practical computer knowledge and digital competence that can be applied beyond the classroom. We aim to make technology easier to understand and more useful through guided learning and practical application.',
    benefits: [
      'Develop essential computer literacy and digital confidence.',
      'Improve efficiency in academic and professional tasks.',
      'Gain practical experience with commonly used software.',
      'Develop creative and technical skills.',
      'Understand modern digital tools and technologies.',
      'Explore opportunities in freelancing and online work.',
      'Prepare for further education and computer-related careers.',
    ],
    goal:
      'Our goal is to equip learners with practical IT knowledge and digital skills that support their educational progress, professional development, and future opportunities.',
  },
};

export const graphicDesigningData = {
  sectionTitle: 'GRAPHIC DESIGNING & MULTIMEDIA',
  badge: 'Visual Arts & Creative Media Production',
  image: '/images/courses/compter images/adobe-photoshop.webp',
  introduction:
    'Courses for individuals interested in creativity, visual communication, digital content creation, and professional design work. Students master industry-standard software to produce stunning visual branding, print media, social graphics, and professional video content.',
  courses: [
    {
      id: 'adobe-photoshop',
      name: 'Adobe Photoshop',
      category: 'Graphic Designing & Multimedia',
      shortSummary:
        'Image editing and graphic design. Learn images, layers, selections, colours, text, effects, posters, banners, advertisements, and social media graphics.',
      fullDescription:
        'Image editing and graphic design. Learn images, layers, selections, colours, text, effects, posters, banners, advertisements, and social media graphics.',
      image: '/images/courses/compter images/adobe-photoshop.webp',
      imageAlt: 'Design studio monitor displaying a layered navy and gold poster composition alongside a graphics tablet and stylus for Adobe Photoshop training',
      iconName: 'palette',
    },
    {
      id: 'adobe-illustrator',
      name: 'Adobe Illustrator',
      category: 'Graphic Designing & Multimedia',
      shortSummary:
        'Vector graphics, scalable designs, logos, icons, illustrations, and business graphics.',
      fullDescription:
        'Vector graphics, scalable designs, logos, icons, illustrations, and business graphics.',
      image: '/images/courses/compter images/adobe-illustrator.webp',
      imageAlt: 'Wide studio monitor displaying vector bezier emblem construction with anchor points alongside a drawing tablet and geometric sketchbook for Adobe Illustrator training',
      iconName: 'pentool',
    },
    {
      id: 'coreldraw',
      name: 'CorelDRAW',
      category: 'Graphic Designing & Multimedia',
      shortSummary:
        'Professional vector graphics for logos, brochures, business cards, flyers, banners, invitations, and printing-related designs.',
      fullDescription:
        'Professional vector graphics for logos, brochures, business cards, flyers, banners, invitations, and printing-related designs.',
      image: '/images/courses/compter images/coreldraw.webp',
      imageAlt: 'Print design workstation displaying brochure layouts, packaging dielines, and navy-and-gold stationery cards for CorelDRAW training',
      iconName: 'palette',
    },
    {
      id: 'canva',
      name: 'Canva',
      category: 'Graphic Designing & Multimedia',
      shortSummary:
        'Use templates and design tools to create social media posts, presentations, posters, certificates, invitations, flyers, and promotional materials.',
      fullDescription:
        'Use templates and design tools to create social media posts, presentations, posters, certificates, invitations, flyers, and promotional materials.',
      image: '/images/courses/compter images/canva.webp',
      imageAlt: 'Modern creative studio desk with laptop displaying a geometric navy and gold layout canvas alongside color swatch cards',
      iconName: 'sparkles',
    },
    {
      id: 'video-editing',
      name: 'Video Editing',
      category: 'Graphic Designing & Multimedia',
      shortSummary:
        'Learn cutting and joining clips, adding text, inserting audio, applying transitions, adjusting sequences, and preparing finished videos.',
      fullDescription:
        'Learn cutting and joining clips, adding text, inserting audio, applying transitions, adjusting sequences, and preparing finished videos.',
      image: '/images/courses/compter images/video-editing.webp',
      imageAlt: 'Multimedia editing suite with widescreen multi-track timeline, audio waveforms, studio headphones, and rotary controller for Video Editing training',
      iconName: 'screen',
    },
    {
      id: 'adobe-premiere-pro',
      name: 'Adobe Premiere Pro',
      category: 'Graphic Designing & Multimedia',
      shortSummary:
        'Professional video editing, audio management, titles, transitions, effects, and exporting videos.',
      fullDescription:
        'Professional video editing, audio management, titles, transitions, effects, and exporting videos.',
      image: '/images/courses/compter images/adobe-premiere-pro.webp',
      imageAlt: 'Dual-monitor post-production workstation displaying color grading scopes, waveforms, and timeline sequences for Adobe Premiere Pro training',
      iconName: 'volume',
    },
    {
      id: 'photo-editing',
      name: 'Photo Editing',
      category: 'Graphic Designing & Multimedia',
      shortSummary:
        'Improve photographs through brightness, contrast, colours, sharpness, backgrounds, retouching, and other visual adjustments.',
      fullDescription:
        'Improve photographs through brightness, contrast, colours, sharpness, backgrounds, retouching, and other visual adjustments.',
      image: '/images/courses/compter images/photo-editing.webp',
      imageAlt: 'Color-calibrated photography retouching workstation showing tonal curves, color wheel, camera lens, and stylus tablet',
      iconName: 'palette',
    },
  ],
};

// -------------------------------------------------------------------------
// 5. WEB DEVELOPMENT AND PROGRAMMING DATA
// -------------------------------------------------------------------------
export const webDevelopmentData = {
  sectionTitle: 'WEB DEVELOPMENT & PROGRAMMING',
  badge: 'Software Engineering & Dynamic Web Systems',
  image: '/images/courses/compter images/Computer course.jpeg',
  introduction:
    'Courses for learners interested in website creation, programming, database technologies, software development, and digital career opportunities. Learn to build modern, responsive, and data-driven web applications.',
  courses: [
    {
      id: 'html-css',
      name: 'HTML & CSS',
      category: 'Web Development & Programming',
      shortSummary:
        'HTML provides webpage structure and content. CSS controls appearance, layout, colours, fonts, and visual design. Students learn to build webpage structures and attractive, responsive website layouts.',
      fullDescription:
        'HTML (HyperText Markup Language): Provides webpage structure and content.\nCSS (Cascading Style Sheets): Controls appearance, layout, colours, fonts, and visual design.\nStudents learn to build webpage structures and attractive, responsive website layouts.',
      image: '/images/courses/compter images/html-css.webp',
      imageAlt: 'Developer monitor displaying split-screen HTML and CSS code alongside a navy, gold, and white responsive webpage preview',
      iconName: 'code',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'Web Development & Programming',
      shortSummary:
        'Learn interactive and dynamic website development, user interactions, form validation, webpage content manipulation, and website functionality.',
      fullDescription:
        'Learn interactive and dynamic website development, user interactions, form validation, webpage content manipulation, and website functionality.',
      image: '/images/courses/compter images/javascript.webp',
      imageAlt: 'Software engineering desk with laptop and monitor displaying interactive UI flow nodes and JavaScript code modules',
      iconName: 'code',
    },
    {
      id: 'python-programming',
      name: 'Python Programming',
      category: 'Web Development & Programming',
      shortSummary:
        'Learn programming fundamentals, problem-solving, variables, data structures, functions, and simple programmes and applications.',
      fullDescription:
        'Learn programming fundamentals, problem-solving, variables, data structures, functions, and simple programmes and applications.',
      image: '/images/courses/compter images/python-programming.webp',
      imageAlt: 'Computer science lab workstation displaying Python algorithms, terminal output, and data-structure diagrams',
      iconName: 'server',
    },
    {
      id: 'web-designing',
      name: 'Web Designing',
      category: 'Web Development & Programming',
      shortSummary:
        'Learn webpage structure, visual appearance, navigation, responsive layouts, and user experience.',
      fullDescription:
        'Learn webpage structure, visual appearance, navigation, responsive layouts, and user experience.',
      image: '/images/courses/compter images/web-designing.webp',
      imageAlt: 'UI/UX design workstation displaying desktop and mobile wireframes with navy, gold, and white palette cards and wireframe sketchpad',
      iconName: 'palette',
    },
    {
      id: 'wordpress',
      name: 'WordPress',
      category: 'Web Development & Programming',
      shortSummary:
        'Learn installation and configuration, themes, plugins, webpage creation, content publishing, and website management.',
      fullDescription:
        'Learn installation and configuration, themes, plugins, webpage creation, content publishing, and website management.',
      image: '/images/courses/compter images/wordpress.webp',
      imageAlt: 'Modern laptop displaying a visual block-based website editor and media library with navy and gold layout sections for WordPress training',
      iconName: 'screen',
    },
    {
      id: 'database-management',
      name: 'Database Management',
      category: 'Web Development & Programming',
      shortSummary:
        'Learn database structures, tables, records, queries, and systematic information organization, storage, retrieval, and management.',
      fullDescription:
        'Learn database structures, tables, records, queries, and systematic information organization, storage, retrieval, and management.',
      image: '/images/courses/compter images/database-management.webp',
      imageAlt: 'Software engineering workstation displaying an entity-relationship schema diagram alongside SQL queries and structured table results',
      iconName: 'database',
    },
  ],
};

// -------------------------------------------------------------------------
// 6. DIGITAL SKILLS AND FREELANCING DATA
// -------------------------------------------------------------------------
export const digitalSkillsData = {
  sectionTitle: 'DIGITAL SKILLS & FREELANCING',
  badge: 'Online Economy & Global Client Opportunities',
  image: '/images/courses/digital-marketing.webp',
  introduction:
    'Courses for individuals interested in online work, digital business skills, and internet-based professional opportunities. Learn to establish high-earning freelance profiles, drive organic search traffic, and leverage state-of-the-art AI productivity tools.',
  courses: [
    {
      id: 'freelancing',
      name: 'Freelancing',
      category: 'Digital Skills & Freelancing',
      shortSummary:
        'Learn freelancing platforms, professional profiles, service descriptions, client communication, proposals, project management, and portfolio development.',
      fullDescription:
        'Learn freelancing platforms, professional profiles, service descriptions, client communication, proposals, project management, and portfolio development.',
      image: '/images/courses/e-commerce.webp',
      imageAlt: 'Independent online seller managing products and orders from a laptop workspace',
      iconName: 'globe',
    },
    {
      id: 'digital-marketing',
      name: 'Digital Marketing',
      category: 'Digital Skills & Freelancing',
      shortSummary:
        'Learn online advertising, content promotion, audience engagement, marketing strategies, and digital communication.',
      fullDescription:
        'Learn online advertising, content promotion, audience engagement, marketing strategies, and digital communication.',
      image: '/images/courses/digital-marketing.webp',
      imageAlt: 'Digital marketing workspace with campaign analytics, advertising plans, and content tools across desktop and laptop screens',
      iconName: 'award',
    },
    {
      id: 'social-media-marketing',
      name: 'Social Media Marketing',
      category: 'Digital Skills & Freelancing',
      shortSummary:
        'Learn social media content creation, post planning, audience understanding, page management, and promotional strategies for platforms such as Facebook, Instagram, and YouTube.',
      fullDescription:
        'Learn social media content creation, post planning, audience understanding, page management, and promotional strategies for platforms such as Facebook, Instagram, and YouTube.',
      image: '/images/courses/digital-marketing.webp',
      imageAlt: 'Campaign planning workspace with performance dashboards, a content calendar, and digital promotion tools',
      iconName: 'volume',
    },
    {
      id: 'seo',
      name: 'SEO — Search Engine Optimization',
      category: 'Digital Skills & Freelancing',
      shortSummary:
        'Learn keyword research, website optimization, content improvement, search visibility, and techniques for attracting relevant organic traffic.',
      fullDescription:
        'Learn keyword research, website optimization, content improvement, search visibility, and techniques for attracting relevant organic traffic.',
      image: '/images/courses/seo.webp',
      imageAlt: 'SEO training workspace with keyword research boards, search analytics, and website performance dashboards',
      iconName: 'compass',
    },
    {
      id: 'e-commerce',
      name: 'E-commerce',
      category: 'Digital Skills & Freelancing',
      shortSummary:
        'Learn online stores, product listings, digital transactions, customer communication, order management, and the fundamentals of online businesses.',
      fullDescription:
        'Learn online stores, product listings, digital transactions, customer communication, order management, and the fundamentals of online businesses.',
      image: '/images/courses/e-commerce.webp',
      imageAlt: 'E-commerce workspace with an online product dashboard, parcels, and shipping supplies',
      iconName: 'shield',
    },
    {
      id: 'ai-tools',
      name: 'Artificial Intelligence (AI) Tools',
      category: 'Digital Skills & Freelancing',
      shortSummary:
        'Introduce practical AI applications for writing assistance, research, content creation, image generation, presentations, productivity, and everyday digital tasks. Also teach responsible use of AI tools and the importance of verifying AI-generated information.',
      fullDescription:
        'Introduce practical AI applications for writing assistance, research, content creation, image generation, presentations, productivity, and everyday digital tasks.\n\nAlso teach responsible use of AI tools and the importance of verifying AI-generated information.',
      image: '/images/courses/ai-tools.webp',
      imageAlt: 'Artificial intelligence workstation displaying machine-learning diagrams, data dashboards, and code',
      iconName: 'sparkles',
    },
  ],
};

// -------------------------------------------------------------------------
// 7. CALLIGRAPHY AND HANDWRITING DATA
// -------------------------------------------------------------------------
export const calligraphySectionData = {
  sectionTitle: 'CALLIGRAPHY & HANDWRITING',
  badge: 'Fine Penmanship & Artistic Script',
  image: '/images/courses/english-calligraphy.webp',
  introduction:
    'At SPNW Educational Palace, our Calligraphy and Handwriting Classes are designed to develop beautiful, neat, and professional writing skills. Through practical exercises, creative techniques, and personalized guidance, students improve their handwriting, letter formation, and artistic expression.',
  courses: [
    {
      id: 'english-handwriting',
      name: '1. English Handwriting Improvement',
      shortSummary:
        'Targeted penmanship training to enhance legibility, speed, correct letter slant, uniform spacing, and tidy handwriting for academics and examinations.',
      fullDescription:
        'Targeted penmanship training to enhance legibility, speed, correct letter slant, uniform spacing, and tidy handwriting for academics and examinations. Students learn proper grip, stroke consistency, and presentation polish.',
      image: '/images/courses/english-handwriting-improvement.webp',
      imageAlt: 'English handwriting practice books with alphabet drills and handwritten sentences on a study desk',
      iconName: 'pen',
    },
    {
      id: 'urdu-handwriting',
      name: '2. Urdu Handwriting Improvement',
      shortSummary:
        'Systematic Nastaliq stroke correction, baseline alignment, correct loop sizing, and rapid neat script for Urdu board exams and professional writing.',
      fullDescription:
        'Systematic Nastaliq stroke correction, baseline alignment, correct loop sizing, and rapid neat script for Urdu board exams and professional writing.',
      image: '/images/courses/urdu-handwriting-improvement.webp',
      imageAlt: 'Urdu Nastaliq handwriting practice in ruled notebooks beside a letter-forming guide',
      iconName: 'pen',
    },
    {
      id: 'english-calligraphy',
      name: '3. English Calligraphy',
      shortSummary:
        'Artistic lettering exploring Gothic, Italic, and Copperplate styles with broad-nib and flex pens for certificates, diplomas, and decorative arts.',
      fullDescription:
        'Artistic lettering exploring Gothic, Italic, and Copperplate styles with broad-nib and flex pens for certificates, diplomas, and decorative arts.',
      image: '/images/courses/english-calligraphy.webp',
      imageAlt: 'English calligraphy practice with ornate lettering, dip pens, and ink on a wooden desk',
      iconName: 'pentool',
    },
    {
      id: 'urdu-calligraphy',
      name: '4. Urdu Calligraphy',
      shortSummary:
        'Traditional and modern Nastaliq calligraphy using qalam, ink, and classical proportions for artistic manuscripts, banners, and aesthetic titles.',
      fullDescription:
        'Traditional and modern Nastaliq calligraphy using qalam, ink, and classical proportions for artistic manuscripts, banners, and aesthetic titles.',
      image: '/images/courses/urdu-calligraphy.webp',
      imageAlt: 'Urdu Nastaliq calligraphy practice with a qalam, ink, and handwritten script on a desk',
      iconName: 'pentool',
    },
    {
      id: 'cursive-writing',
      name: '5. Cursive Writing',
      shortSummary:
        'Graceful, flowing connected-script training that develops smooth hand motor skills, continuous strokes, and elegant cursive penmanship.',
      fullDescription:
        'Graceful, flowing connected-script training that develops smooth hand motor skills, continuous strokes, and elegant cursive penmanship.',
      image: '/images/courses/cursive-writing.webp',
      imageAlt: 'Cursive writing practice in connected script beside letter-formation worksheets and a fountain pen',
      iconName: 'pen',
    },
    {
      id: 'creative-lettering',
      name: '6. Creative Lettering',
      shortSummary:
        'Modern brush pen lettering, banner typography, 3D shading, monogram design, and expressive letter craft for posters and design projects.',
      fullDescription:
        'Modern brush pen lettering, banner typography, 3D shading, monogram design, and expressive letter craft for posters and design projects.',
      image: '/images/courses/creative-lettering.webp',
      imageAlt: 'Creative lettering sketches and colorful brush pens in an open lettering workbook',
      iconName: 'sparkles',
    },
    {
      id: 'handwriting-beginners',
      name: '7. Handwriting for Beginners',
      shortSummary:
        'Gentle, foundational posture, pencil grip, motor control, line discipline, and shape recognition for young learners and novice writers.',
      fullDescription:
        'Gentle, foundational posture, pencil grip, motor control, line discipline, and shape recognition for young learners and novice writers.',
      image: '/images/courses/handwriting-beginners.webp',
      imageAlt: 'Beginner handwriting workbook with traced letters, pencils, and colorful learning materials',
      iconName: 'book',
    },
  ],
};

// -------------------------------------------------------------------------
// 8. TUITION CLASSES DATA
// -------------------------------------------------------------------------
export const tuitionSectionData = {
  sectionTitle: 'TUITION CLASSES',
  badge: 'Academic Foundation & School Coaching',
  image: '/images/courses/tuition-classes.webp',
  introduction:
    'At SPNW Educational Palace, we offer quality tuition classes designed to strengthen students\' academic foundations, improve their understanding of school subjects, and enhance their...',
  notice:
    'Official academic coaching program conducted by certified subject mentors at SPNW Educational Palace, Hayatabad, Peshawar.',
  highlights: [
    'Concept-oriented teaching methodology',
    'Small student-to-teacher ratio for individualized guidance',
    'Regular evaluation and continuous academic feedback',
    'Dedicated support for school syllabus reinforcement',
  ],
};
