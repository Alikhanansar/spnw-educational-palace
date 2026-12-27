export interface CropCoordinates {
  bgX: number;
  bgY: number;
  bgSize: string;
}

export const DEFAULT_CROP_COORDINATES: CropCoordinates = {
  bgX: 50,
  bgY: 20,
  bgSize: 'cover',
};

export function getCropCoordinates(
  item?: { cropCoordinates?: Partial<CropCoordinates> | null; bgX?: number; bgY?: number; bgSize?: string } | null
): CropCoordinates {
  const coords = item && 'cropCoordinates' in item && item.cropCoordinates ? item.cropCoordinates : item;
  return {
    bgX: typeof coords?.bgX === 'number' ? coords.bgX : 50,
    bgY: typeof coords?.bgY === 'number' ? coords.bgY : 20,
    bgSize: coords?.bgSize || 'cover',
  };
}

export interface ManagingDirector {
  id: string;
  name: string;
  role: string;
  designation?: string;
  bio: string;
  excerpt?: string;
  fullBiography: string;
  image: string;
  fallbackImage: string;
  qualification?: string;
  department?: string;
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

// =========================================================================
// SECTION 2: MANAGING DIRECTORS — EXACTLY 3 PROFILES
// =========================================================================
const rawManagingDirectorsList: ManagingDirector[] = [
  {
    id: 'dir-1',
    name: 'Rahmat Ullah',
    role: ' Chairman ',
    designation: ' Chairman ',
    department: 'Strategic Direction & Institutional Development',
    bio: 'The Managing Director of SPNW Educational Palace is an experienced educator and visionary academic leader with over 20 years of teaching experience in the field of education. Based in London, UK, he brings international educational perspectives and practical teaching expertise.',
    excerpt: 'An experienced educator and visionary academic leader with over 20 years of teaching experience. Based in London, United Kingdom, bringing international educational perspectives and practical teaching expertise to SPNW Educational Palace.',
    fullBiography: ` 

As Chairman of SPNW Educational Palace, Rahmat plays a vital role in defining the institution's strategic vision, guiding its leadership, and steering its overall progress. Drawing upon his previous experience as Managing Director, he brings valuable institutional insight and a deep understanding of academic administration, organizational management, and educational development.

Despite being based abroad, he maintains a strong connection with the institution through continuous guidance, strategic involvement, and decisive leadership. He remains instrumental in shaping institutional policies, supervising major initiatives, and directing the management towards achieving the organization's long-term goals.

Driven by a vision of excellence and a passion for educational advancement, he is committed to strengthening institutional standards, encouraging innovation, and fostering an environment where professionalism, academic integrity, and continuous development remain central priorities. His leadership and continued dedication serve as an important foundation for the progress, stability, and future aspirations of SPNW Educational Palace.`,
    image: '/images/directors/rahmat-ullah.jpeg',
    fallbackImage: '/images/managingDirectors/rahmat-ullah.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 10,
      bgSize: 'cover',
    },
  },
  {
    id: 'dir-2',
    name: 'Hayat Ullah',
    role: 'Managing Director ',
    designation: 'Managing Director ',
    department: 'Academic & Administrative Operations',
    bio: 'As Assistant Director of SPNW Educational Palace, he plays a pivotal role in strengthening institutional leadership, overseeing academic and administrative operations, and fostering a culture of excellence, professionalism, and continuous improvement.',
    excerpt: 'Plays a pivotal role in strengthening institutional leadership, coordinating academic and administrative operations, and fostering a disciplined, student-centered learning environment.',
    fullBiography: `Hayat Ullah, the Managing Director of SPNW Educational Palace, is the driving force behind the institution's vision, leadership, and continued growth. With a strong commitment to educational excellence and institutional development, he provides strategic direction and ensures the highest standards of academic and administrative management. His leadership focuses on building a professional teaching environment, empowering faculty members, introducing effective educational practices, and maintaining a culture of discipline, integrity, and continuous improvement.

He works closely with the academic and administrative teams to strengthen institutional operations, enhance teaching quality, and ensure that every student receives a productive and rewarding learning experience. Through his forward-thinking vision, strong leadership, and dedication to educational advancement, he strives to make SPNW Educational Palace a centre of quality education, professional development, and academic excellence.

His commitment goes beyond institutional management; it reflects a vision of transforming students into confident, capable, and well-prepared individuals who can succeed in an increasingly competitive world.`,
    image: '/images/directors/hayat-ullah.jpeg',
    fallbackImage: '/images/managingDirectors/hayat-ullah.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 18,
      bgSize: 'cover',
    },
  },
  {
    id: 'dir-3',
    name: 'Nasr Ullah',
    role: 'Lead Curriculum and Learning Materials Developer',
    designation: 'Lead Curriculum and Learning Materials Developer',
    department: 'Curriculum & Learning Materials Development',
    qualification: 'M.A. English Language Teaching (University of East London, UK)',
    bio: 'Senior faculty member and Lead Curriculum and Materials Developer based in London. Oversees the development and improvement of structured learning materials across all language levels including SPNW Series A1 to C2, Grammar, and Pronunciation books.',
    excerpt: 'Holds a Master’s degree in ELT from University of East London, UK. Oversees proprietary SPNW Series A1–C2, Grammar, and Pronunciation learning materials for structured English proficiency.',
    fullBiography: `Nasr Ullah has been part of SPNW Educational Palace as a senior faculty member and Lead Curriculum and Materials Developer. He has taught specialised classes in grammar, pronunciation, conversation, and IELTS preparation. He has also served as a lecturer at university level.

He holds a Bachelor's degree in English Linguistics from the Institute of Management Sciences, Peshawar, and a Master's degree in English Language Teaching from the University of East London, UK.

He is currently based in London and has taught English in both England and Ireland.

At SPNW Educational Palace, he serves as the Lead Curriculum and Materials Developer, overseeing the development and improvement of learning materials for all language levels, including SPNW Series A1, A2, B1, B2, C1, and C2, as well as the SPNW Series Grammar Book and SPNW Series Pronunciation Book.

His work helps provide students and teachers with structured, engaging, and consistent learning materials across all levels of English.`,
    image: '/images/directors/nasr-ullah.jpeg',
    fallbackImage: '/images/managingDirectors/nasr-ullah.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 25,
      bgSize: 'cover',
    },
  },
];

// =========================================================================
// SECTION 3: MALE FACULTY MEMBERS — 24 PROFILES (IN EXACT ORDER)
// =========================================================================
const rawMaleFacultyList: TeacherRecord[] = [
  {
    id: 'm-3',
    number: '01',
    displayOrder: 1,
    name: 'Iqrar Shinwari',
    role: 'Senior English Language Instructor',
    designation: 'Senior English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Strengthens students\' linguistic abilities and communication skills through effective teaching practices and language accuracy.',
    fullBiography: 'Iqrar Shinwari is a dedicated Senior English Language Instructor who plays an important role in strengthening students\' linguistic abilities and communication skills. With a strong emphasis on effective teaching practices, language accuracy, and student engagement, he strives to create a productive learning environment where students can develop confidence, improve their English proficiency, and achieve their academic goals.',
    specialties: 'Linguistic Abilities & Communication',
    image: '/images/teachers/iqrar-shinwari.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'book',
  },
  {
    id: 'm-4',
    number: '02',
    displayOrder: 2,
    name: 'Hasnain Khan',
    role: 'Senior English Language Instructor',
    designation: 'Senior English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Delivers quality language education through interactive teaching methods, clear explanations, and meaningful classroom activities.',
    fullBiography: 'As a Senior English Language Instructor, Hasnain Khan is committed to delivering quality language education through interactive teaching methods and meaningful classroom activities. His focus on student participation, clear explanations, and practical language application helps learners strengthen their communication abilities, develop essential language skills, and become more confident English speakers.',
    specialties: 'Interactive Methods & Practical Application',
    image: '/images/teachers/hasnain-khan.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'chat',
  },
  {
    id: 'm-5',
    number: '03',
    displayOrder: 3,
    name: 'Noman Shinwari',
    role: 'Senior English Language Instructor',
    designation: 'Senior English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Emphasizes academic discipline, effective learning strategies, and continuous student improvement in grammar and communication.',
    fullBiography: 'Noman Shinwari is a committed Senior English Language Instructor who emphasizes academic discipline, effective learning strategies, and continuous student improvement. Through structured instruction and a supportive classroom atmosphere, he works to enhance students\' understanding of English grammar, vocabulary, and communication, encouraging them to develop both linguistic competence and confidence.',
    specialties: 'Grammar, Vocabulary & Communication',
    image: '/images/teachers/noman-shinwari.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'book',
  },
  {
    id: 'm-6',
    number: '04',
    displayOrder: 4,
    name: 'Riaz Ali',
    role: 'Senior English Language Instructor',
    designation: 'Senior English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Focuses on clarity, active participation, and everyday practical use of English to inspire learners to overcome communication barriers.',
    fullBiography: 'Riaz Ali serves as a Senior English Language Instructor with a strong commitment to improving students\' language proficiency and overall academic performance. His teaching approach emphasizes clarity, active participation, and the practical use of English in everyday situations. He strives to inspire learners to overcome communication barriers and express themselves with greater fluency and accuracy.',
    specialties: 'Fluency, Accuracy & Everyday English',
    image: '/images/teachers/riaz-ali.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'mic',
  },
  {
    id: 'm-7',
    number: '05',
    displayOrder: 5,
    name: 'Muhammad Asif',
    role: 'Junior English Language Instructor',
    designation: 'Junior English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Helps students build a strong foundation in English through regular practice, active learning, and classroom interaction.',
    fullBiography: 'Muhammad Asif is an enthusiastic Junior English Language Instructor dedicated to helping students build a strong foundation in English. By encouraging classroom interaction, regular practice, and active learning, he aims to make language acquisition both accessible and enjoyable. His commitment to student progress contributes to a positive and motivating educational environment.',
    specialties: 'Foundational English & Active Learning',
    image: '/images/teachers/muhammad-asif.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'book',
  },
  {
    id: 'm-8',
    number: '06',
    displayOrder: 6,
    name: 'Bakhtyar Ali',
    role: 'Junior English Language Instructor',
    designation: 'Junior English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Develops essential English language skills through engaging lessons, vocabulary expansion, and practical learning activities.',
    fullBiography: 'As a Junior English Language Instructor, Bakhtyar Ali focuses on developing students\' essential English language skills through engaging lessons and practical learning activities. He encourages learners to participate confidently, expand their vocabulary, and strengthen their understanding of fundamental language structures. His dedication to effective instruction supports students in their journey toward better communication.',
    specialties: 'Vocabulary & Language Structures',
    image: '/images/teachers/bakhtyar-ali.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'speech',
  },
  {
    id: 'm-9',
    number: '07',
    displayOrder: 7,
    name: 'Muhammad Amir',
    role: 'Junior English Language Instructor',
    designation: 'Junior English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Helps learners improve speaking, listening, reading, and writing through patient guidance and student-centered methods.',
    fullBiography: 'Muhammad Amir is a motivated Junior English Language Instructor who strives to make English learning a rewarding experience for students. Through patient guidance, interactive classroom practices, and consistent encouragement, he helps learners improve their speaking, listening, reading, and writing abilities. His student-centered approach promotes confidence, curiosity, and steady academic development.',
    specialties: 'Speaking, Listening, Reading & Writing',
    image: '/images/teachers/muhammad-amir.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'headphones',
  },
  {
    id: 'm-10',
    number: '08',
    displayOrder: 8,
    name: 'Rehan Ahmad',
    role: 'Junior English Language Instructor',
    designation: 'Junior English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Emphasizes an encouraging and communicative classroom where students practice speaking regularly and participate in discussions.',
    fullBiography: 'Rehan Ahmad serves as a Junior English Language Instructor with a particular emphasis on creating an encouraging and communicative classroom environment. He motivates students to practice English regularly, participate in discussions, and express their ideas without hesitation. His commitment to practical language learning helps students gradually develop fluency, accuracy, and confidence in communication.',
    specialties: 'Fluency, Accuracy & Discussion',
    image: '/images/teachers/rehan-ahmad.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'chat',
  },
  {
    id: 'm-11',
    number: '09',
    displayOrder: 9,
    name: 'Noor Ullah',
    role: 'Junior English Language Instructor',
    designation: 'Junior English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Supports students with strong language fundamentals, consistent practice, and active classroom involvement.',
    fullBiography: 'Noor Ullah is a passionate Junior English Language Instructor committed to supporting students throughout their language-learning journey. He emphasizes the importance of strong language fundamentals, consistent practice, and active classroom involvement. Through his supportive teaching approach, he aims to help learners overcome linguistic challenges and develop the skills necessary for effective English communication.',
    specialties: 'Language Fundamentals & Practice',
    image: '/images/teachers/noor-ullah.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'pen',
  },
  {
    id: 'm-12',
    number: '10',
    displayOrder: 10,
    name: 'Tayyab Khan',
    role: 'Junior English Language Instructor',
    designation: 'Junior English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Fosters an engaging learning atmosphere encouraging participation, vocabulary development, and grammatical concepts.',
    fullBiography: 'As a Junior English Language Instructor, Tayyab Khan is dedicated to fostering an engaging learning atmosphere where students feel motivated to improve their English skills. His approach encourages participation, vocabulary development, and the practical application of grammatical concepts. By promoting continuous improvement and positive learning habits, he contributes to students\' growing confidence and language proficiency.',
    specialties: 'Grammar Concepts & Vocabulary',
    image: '/images/teachers/tayyab-khan.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'book',
  },
  {
    id: 'm-13',
    number: '11',
    displayOrder: 11,
    name: 'Gul Sher',
    role: 'Junior English Language Instructor',
    designation: 'Junior English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Focuses on helping students understand and apply English effectively through clear instruction, guided practice, and encouragement.',
    fullBiography: 'Gul Sher is a hardworking Junior English Language Instructor who focuses on helping students understand and apply English effectively. Through clear instruction, guided practice, and consistent encouragement, he supports learners in developing essential communication skills. His dedication to creating a welcoming classroom environment helps students participate actively and progress toward their language-learning objectives.',
    specialties: 'Guided Practice & Communication',
    image: '/images/teachers/gul-sher.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'award',
  },
  {
    id: 'm-22',
    number: '12',
    displayOrder: 12,
    name: 'Shoaib Rahman',
    role: 'Faculty Member',
    designation: 'Junior English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'Faculty',
    bio: 'A dedicated faculty member committed to supportive teaching, student engagement, and a positive learning environment.',
    fullBiography:
      'Shoaib Rahman serves as a Faculty Member at SPNW Educational Palace, contributing to a welcoming and well-organized learning environment. With a student-centered approach, he supports effective classroom participation, clear communication, and consistent academic guidance while helping learners develop confidence and achieve their educational goals.',
    specialties: 'Student Support & Classroom Learning',
    image: '/images/teachers/Shoidbe Rehman.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 20,
      bgSize: 'cover',
    },
    iconType: 'book',
  },
  {
    id: 'm-23',
    number: '13',
    displayOrder: 13,
    name: 'Muhib Khan',
    role: 'Experience Gainer',
    designation: 'Experience Gainer',
    gender: 'male',
    category: 'special',
    categoryLabel: 'Faculty',
    bio: 'Experience Gainer at SPNW Educational Palace, supporting classroom learning and institutional academic activities.',
    fullBiography:
      'Muhib Khan serves as an Experience Gainer at SPNW Educational Palace, supporting classroom activities and contributing to a positive, well-organized learning environment.',
    specialties: 'Classroom Support & Practice',
    image: '/images/teachers/Muhib Khan.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 18,
      bgSize: 'cover',
    },
    iconType: 'cap',
  },
  {
    id: 'm-24',
    number: '14',
    displayOrder: 14,
    name: 'Subhan Khan',
    role: 'English Language Instructor',
    designation: 'English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'English Language Instructor at SPNW Educational Palace.',
    fullBiography:
      'Subhan Khan serves as an English Language Instructor at SPNW Educational Palace.',
    specialties: 'English Language Instruction',
    image: '/images/teachers/Subhan Khan.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 16,
      bgSize: 'cover',
    },
    iconType: 'book',
  },
  {
    id: 'm-25',
    number: '15',
    displayOrder: 15,
    name: 'Waqas Khan',
    role: 'English Language Instructor',
    designation: 'English Language Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'English Language Instructor at SPNW Educational Palace.',
    fullBiography:
      'Waqas Khan serves as an English Language Instructor at SPNW Educational Palace.',
    specialties: 'English Language Instruction',
    image: '/images/teachers/Waqas Khan.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 22,
      bgSize: 'cover',
    },
    iconType: 'speech',
  },
  {
    id: 'm-26',
    number: '16',
    displayOrder: 16,
    name: 'Shafiq Shinwari',
    role: 'Junior English Language Instructor',
    designation: 'EFL Instructor',
    gender: 'male',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'EFL Instructor at SPNW Educational Palace.',
    fullBiography:
      'Shafiq Shinwari serves as an EFL Instructor at SPNW Educational Palace.',
    specialties: 'EFL Instruction',
    image: '/images/teachers/Shafiq Shinwari.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 18,
      bgSize: 'cover',
    },
    iconType: 'book',
  },
  {
    id: 'm-14',
    number: '17',
    displayOrder: 17,
    name: 'Shabir Hussain',
    role: 'IT Department In-charge',
    designation: 'IT Department In-charge',
    gender: 'male',
    category: 'computer',
    categoryLabel: 'IT & Systems',
    bio: 'Oversees IT systems, technical assistance, and digital operational efficiency supporting academic and administrative activities.',
    fullBiography: 'As IT Department In-charge at SPNW Educational Palace, Shabeer Hussain plays an essential role in managing the institution\'s technological resources and supporting its digital operations. His responsibilities include overseeing IT systems, providing technical assistance, and ensuring the effective use of technology in academic and administrative activities. Through his commitment to technological efficiency and continuous improvement, he contributes to a modern, organized, and productive educational environment.',
    specialties: 'IT Infrastructure & Digital Operations',
    image: '/images/teachers/shabir-hussain.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'server',
  },
  {
    id: 'm-15',
    number: '18',
    displayOrder: 18,
    name: 'Sirat Sadat',
    role: 'Admission In-charge',
    designation: 'Admission In-charge',
    gender: 'male',
    category: 'special',
    categoryLabel: 'Administration',
    bio: 'Manages the enrollment process, student inquiries, record management, and welcoming guidance for prospective students and parents.',
    fullBiography: 'Sirat Sadat serves as Admission In-charge at SPNW Educational Palace, playing a significant role in managing the admission process and guiding prospective students throughout their enrollment journey. With a focus on effective communication, accurate record management, and student satisfaction, he helps ensure a smooth and welcoming admission experience. His dedication to professionalism and organizational efficiency contributes to maintaining the institution\'s positive reputation and strengthening its relationship with students and parents.',
    specialties: 'Admissions & Student Counseling',
    image: '/images/teachers/sirat-sadat.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'badge',
  },
  {
    id: 'm-16',
    number: '19',
    displayOrder: 19,
    name: 'Asad Ullah',
    role: 'Office Assistant',
    designation: 'Office Assistant',
    gender: 'male',
    category: 'special',
    categoryLabel: 'Administration',
    bio: 'Contributes to institutional coordination through documentation assistance, organized records, and daily administrative support.',
    fullBiography: 'Asad Ullah is a dedicated Office Assistant who contributes to the smooth functioning of SPNW Educational Palace through effective administrative support and daily office coordination. His responsibilities involve assisting with documentation, maintaining organized records, facilitating communication, and supporting routine institutional operations. Through his reliability, cooperation, and attention to detail, he helps create an efficient and well-managed administrative environment.',
    specialties: 'Administrative Support & Records',
    image: '/images/teachers/asad-ullah.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'desktop',
  },
  {
    id: 'm-17',
    number: '20',
    displayOrder: 20,
    name: 'Shahid Islam',
    role: 'Teacher Assistant',
    designation: 'Teacher Assistant',
    gender: 'male',
    category: 'english',
    categoryLabel: 'Academic Support',
    bio: 'Supports instructors with instructional materials, classroom coordination, discipline, and student learning assistance.',
    fullBiography: 'As a Teacher Assistant at SPNW Educational Palace, Shahid Islam plays a valuable role in supporting instructors and facilitating effective classroom activities. He assists with academic materials, student coordination, and various instructional responsibilities to help maintain an organized learning environment. His dedication to teamwork, discipline, and student support contributes to the smooth delivery of educational activities and the overall academic progress of learners.',
    specialties: 'Instructional Coordination & Support',
    image: '/images/teachers/shahid-islam.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'quill',
  },
  {
    id: 'm-18',
    number: '21',
    displayOrder: 21,
    name: 'Hasnain Afridi',
    role: 'Teacher Assistant',
    designation: 'Teacher Assistant',
    gender: 'male',
    category: 'english',
    categoryLabel: 'Academic Support',
    bio: 'Provides essential assistance to teaching staff through instructional preparation, classroom coordination, and student support.',
    fullBiography: 'Hasnain Afridi serves as a Teacher Assistant at SPNW Educational Palace, providing essential support to teaching staff and contributing to the effective management of classroom activities. Through his involvement in instructional preparation, student assistance, and academic coordination, he helps create a supportive and productive learning atmosphere. His cooperative approach and commitment to educational excellence strengthen classroom efficiency and enhance students\' overall learning experience.',
    specialties: 'Classroom Preparation & Assistance',
    image: '/images/teachers/hasnain-afridi.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'pen',
  },
  {
    id: 'm-19',
    number: '22',
    displayOrder: 22,
    name: 'Jasim Khan',
    role: 'Teacher Assistant',
    designation: 'Teacher Assistant',
    gender: 'male',
    category: 'english',
    categoryLabel: 'Academic Support',
    bio: 'Supports instructors with instructional arrangements, learning materials preparation, student activities, and daily academic tasks.',
    fullBiography: `Jasim Khan serves as a Teacher Assistant at SPNW Educational Palace, playing a supportive role in facilitating classroom activities and assisting instructors with their academic responsibilities.

His contributions include helping with instructional arrangements, coordinating student activities, preparing learning materials, and supporting the smooth execution of daily academic tasks.

Through his cooperation, sense of responsibility, and commitment to maintaining an organized learning environment, he helps teachers perform their duties effectively and ensures that students receive the necessary academic support.

His dedication to teamwork and institutional development contributes positively to the overall teaching and learning experience at SPNW Educational Palace.`,
    specialties: 'Instructional Arrangements & Materials',
    image: '/images/teachers/jasim-khan.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'book',
  },
  {
    id: 'm-20',
    number: '23',
    displayOrder: 23,
    name: 'Anas Shinwari',
    role: 'Social Media Organizer',
    designation: 'Social Media Organizer',
    gender: 'male',
    category: 'special',
    categoryLabel: 'Media & Outreach',
    bio: 'Responsible for digital presence, social media content, promotion of academic achievements, and public community engagement.',
    fullBiography: 'Anas Shinwari is a creative and dedicated Social Media Organizer responsible for supporting the digital presence and public engagement of SPNW Educational Palace. Through the organization of social media content, promotion of institutional activities, and presentation of academic achievements, he helps communicate the institution\'s vision to a wider audience. His commitment to effective digital communication contributes to strengthening SPNW\'s online identity, community engagement, and institutional reputation.',
    specialties: 'Social Media & Digital Outreach',
    image: '/images/teachers/anas-shinwari.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'palette',
  },
  {
    id: 'm-21',
    number: '24',
    displayOrder: 24,
    name: 'Fayyaz Khan',
    role: 'Security In-charge',
    designation: 'Security In-charge',
    gender: 'male',
    category: 'special',
    categoryLabel: 'Campus Security',
    bio: 'Maintains institutional safety, oversees premises access, and ensures a secure, disciplined environment for students and faculty.',
    fullBiography: 'As Security In-charge at SPNW Educational Palace, Fayyaz Khan plays a vital role in maintaining a safe, secure, and disciplined institutional environment. His responsibilities include overseeing security arrangements, monitoring access to the premises, and supporting the safety and well-being of students, faculty, staff, and visitors. Through his vigilance, sense of responsibility, and commitment to institutional safety, he contributes to a peaceful and well-protected atmosphere where educational activities can take place with confidence.',
    specialties: 'Premises Security & Campus Safety',
    image: '/images/teachers/fayaz khan.png',
    fallbackImage: '/images/about/spnw-building-about-2026.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 15,
      bgSize: 'cover',
    },
    iconType: 'award',
  },
];

// =========================================================================
// SECTION 4: FEMALE FACULTY MEMBERS — EXACTLY 6 PROFILES (IN EXACT ORDER)
// =========================================================================
const rawFemaleFacultyList: TeacherRecord[] = [
  {
    id: 'f-1',
    number: '01',
    name: 'Sosan Panah',
    role: 'Senior English Language Instructor',
    designation: 'Senior English Language Instructor',
    gender: 'female',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Dedicated instructor emphasizing language accuracy, meaningful communication, and active student participation for continuous progress.',
    fullBiography: 'Sosan Panah is a dedicated Senior English Language Instructor who contributes to the academic development of students through effective teaching practices and a supportive learning environment. Her emphasis on language accuracy, meaningful communication, and active student participation helps learners strengthen their English proficiency. She is committed to encouraging confidence, independent learning, and continuous academic improvement.',
    specialties: 'Language Accuracy & Active Participation',
    image: '/images/teachers/sosan-panah.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'book',
  },
  {
    id: 'f-2',
    number: '02',
    name: 'Maryam',
    role: 'Senior English Language Instructor',
    designation: 'Senior English Language Instructor',
    gender: 'female',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Committed to educational excellence and developing students\' linguistic competence and critical thinking abilities in English.',
    fullBiography: 'As a Senior English Language Instructor, Maryam is committed to promoting educational excellence and helping students achieve greater confidence in English communication. Through engaging instruction, thoughtful guidance, and a strong focus on individual learning needs, she works to develop students\' linguistic competence and critical thinking abilities. Her dedication to quality education contributes to a positive and intellectually stimulating classroom experience.',
    specialties: 'Linguistic Competence & Critical Thinking',
    image: '/images/teachers/maryam.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'speech',
  },
  {
    id: 'f-3',
    number: '03',
    name: 'Saima Ghaznavi',
    role: 'Senior English Language Instructor',
    designation: 'Senior English Language Instructor',
    gender: 'female',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Accomplished educator emphasizing effective communication, language development, and consistent student academic progress.',
    fullBiography: 'Saima Ghaznavi is an accomplished and dedicated Senior English Language Instructor who strives to create meaningful learning experiences for her students. Her teaching philosophy emphasizes effective communication, language development, and the importance of consistent academic progress. By encouraging students to express their ideas clearly and participate confidently, she supports the development of capable and independent English language learners.',
    specialties: 'Communication & Independent Learning',
    image: '/images/teachers/saima-ghaznavi.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'chat',
  },
  {
    id: 'f-4',
    number: '04',
    name: 'Zuhal Shujahe',
    role: 'Junior English Language & Handwriting Instructor',
    designation: 'Junior English Language & Handwriting Instructor',
    gender: 'female',
    category: 'special',
    categoryLabel: 'English & Handwriting',
    bio: 'Focuses on communication abilities alongside developing neat, legible, and well-organized handwriting and presentation skills.',
    fullBiography: 'Zuhal Shujahe is a dedicated Junior English Language and Handwriting Instructor who focuses on developing students\' communication abilities alongside their written presentation skills. Through careful guidance, structured practice, and attention to detail, she helps learners improve their English language foundations while developing neat, legible, and well-organized handwriting. Her commitment to both linguistic accuracy and effective written expression supports students\' overall academic development.',
    specialties: 'Language Foundations & Neat Handwriting',
    image: '/images/teachers/zuhal-shujahe.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'pentool',
  },
  {
    id: 'f-5',
    number: '05',
    name: 'Fatima Mubeen',
    role: 'Junior English Language Instructor',
    designation: 'Junior English Language Instructor',
    gender: 'female',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Passionate about helping students discover their potential through interactive instruction and regular communication practice.',
    fullBiography: 'Fatima Mubeen is an enthusiastic Junior English Language Instructor who is passionate about helping students discover their potential in language learning. She emphasizes interactive instruction, regular communication practice, and a welcoming classroom atmosphere. By encouraging learners to ask questions, share ideas, and actively participate, she helps build the confidence and essential language skills needed for academic and personal growth.',
    specialties: 'Interactive Instruction & Speaking Confidence',
    image: '/images/teachers/fatima-mubeen.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'mic',
  },
  {
    id: 'f-6',
    number: '06',
    name: 'Maryam Ali',
    role: 'Junior English Language Instructor',
    designation: 'Junior English Language Instructor',
    gender: 'female',
    category: 'english',
    categoryLabel: 'English Language',
    bio: 'Committed to making English education engaging, accessible, and meaningful with fundamental skills and consistent guidance.',
    fullBiography: 'As a Junior English Language Instructor, Maryam Ali is committed to making English language education engaging, accessible, and meaningful for every learner. Her approach focuses on strengthening fundamental language skills, encouraging classroom participation, and supporting students through consistent guidance. With a positive attitude toward teaching and learning, she strives to inspire students to communicate effectively and develop a lasting interest in English.',
    specialties: 'Fundamental Language & Guidance',
    image: '/images/teachers/maryam-ali.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    iconType: 'award',
  },
];

// Safe mapping ensuring that every profile ALWAYS has valid cropCoordinates
const ensureCropCoordinates = <T extends { cropCoordinates?: CropCoordinates }>(item: T): T & { cropCoordinates: CropCoordinates } => ({
  ...item,
  cropCoordinates: {
    bgX: typeof item.cropCoordinates?.bgX === 'number' ? item.cropCoordinates.bgX : DEFAULT_CROP_COORDINATES.bgX,
    bgY: typeof item.cropCoordinates?.bgY === 'number' ? item.cropCoordinates.bgY : DEFAULT_CROP_COORDINATES.bgY,
    bgSize: item.cropCoordinates?.bgSize || DEFAULT_CROP_COORDINATES.bgSize,
  },
});

// SECTION 2: MANAGING DIRECTORS — EXACTLY 3 LEADERSHIP PROFILES (used by Statistics & Home Preview)
export const managingDirectorsList: ManagingDirector[] = rawManagingDirectorsList.map(ensureCropCoordinates);

// TEACHERS PAGE LEADERSHIP SECTION — EXACTLY 5 PROFILES IN SPECIFIED ORDER
const rawTeachersPageLeadershipList: ManagingDirector[] = [
  {
    id: 'dir-1',
    name: 'Rahmat Ullah',
    role: 'Chairman',
    designation: 'Chairman',
    department: 'Strategic Direction & Institutional Development',
    bio: "As Chairman of SPNW Educational Palace, Rahmat plays a vital role in defining the institution's strategic vision, guiding its leadership, and steering its overall progress.",
    excerpt:
      "As Chairman of SPNW Educational Palace, Rahmat plays a vital role in defining the institution's strategic vision, guiding its leadership, and steering its overall progress.",
    fullBiography: `As Chairman of SPNW Educational Palace, Rahmat plays a vital role in defining the institution's strategic vision, guiding its leadership, and steering its overall progress. Drawing upon his previous experience as Managing Director, he brings valuable institutional insight and a deep understanding of academic administration, organizational management, and educational development.

Despite being based abroad, he maintains a strong connection with the institution through continuous guidance, strategic involvement, and decisive leadership. He remains instrumental in shaping institutional policies, supervising major initiatives, and directing the management towards achieving the organization's long-term goals.

Driven by a vision of excellence and a passion for educational advancement, he is committed to strengthening institutional standards, encouraging innovation, and fostering an environment where professionalism, academic integrity, and continuous development remain central priorities. His leadership and continued dedication serve as an important foundation for the progress, stability, and future aspirations of SPNW Educational Palace.`,
    image: '/images/directors/rahmat-ullah.jpeg',
    fallbackImage: '/images/managingDirectors/rahmat-ullah.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 10,
      bgSize: 'cover',
    },
  },
  {
    id: 'dir-2',
    name: 'Hayat Ullah',
    role: 'Managing Director',
    designation: 'Managing Director',
    department: 'Academic & Administrative Operations',
    bio: "Hayat Ullah, the Managing Director of SPNW Educational Palace, is the driving force behind the institution's vision, leadership, and continued growth.",
    excerpt:
      "Hayat Ullah, the Managing Director of SPNW Educational Palace, is the driving force behind the institution's vision, leadership, and continued growth.",
    fullBiography: `Hayat Ullah, the Managing Director of SPNW Educational Palace, is the driving force behind the institution's vision, leadership, and continued growth. With a strong commitment to educational excellence and institutional development, he provides strategic direction and ensures the highest standards of academic and administrative management. His leadership focuses on building a professional teaching environment, empowering faculty members, introducing effective educational practices, and maintaining a culture of discipline, integrity, and continuous improvement.

He works closely with the academic and administrative teams to strengthen institutional operations, enhance teaching quality, and ensure that every student receives a productive and rewarding learning experience. Through his forward-thinking vision, strong leadership, and dedication to educational advancement, he strives to make SPNW Educational Palace a centre of quality education, professional development, and academic excellence.

His commitment goes beyond institutional management; it reflects a vision of transforming students into confident, capable, and well-prepared individuals who can succeed in an increasingly competitive world.`,
    image: '/images/directors/hayat-ullah.jpeg',
    fallbackImage: '/images/managingDirectors/hayat-ullah.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 18,
      bgSize: 'cover',
    },
  },
  {
    id: 'dir-wilayat-wali',
    name: 'Wilayat Wali',
    role: 'Supervisor  of Spnw',
    designation: 'Institute Supervisor',
    department:
      'Special Grammar, Special Pronunciation, Special Conversation, IELTS, Duolingo, PTE & TOEFL',
    bio: 'Wilayat Wali is a dedicated Senior English Language Supervisor at SPNW Educational Palace, specializing in advanced language development and test preparation.',
    excerpt:
      'Wilayat Wali is a dedicated Senior English Language Supervisor at SPNW Educational Palace, specializing in advanced language development and test preparation.',
    fullBiography:
      'Wilayat Wali is a dedicated Senior English Language Supervisor at SPNW Educational Palace, specializing in advanced language development and test preparation. He conducts Special Pronunciation, Special Conversation, and Special Grammar classes, along with preparation courses for internationally recognized English proficiency tests, including IELTS, Duolingo, PTE, and TOEFL. His aim is to help students develop accuracy, fluency, confidence, and effective communication skills.',
    image: '/images/managingDirectors/wilayat-wali.jpeg',
    fallbackImage: '/images/managingDirectors/wilayat-wali.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 18,
      bgSize: 'cover',
    },
  },
  {
    id: 'dir-3',
    name: 'Nasr Ullah',
    role: 'Lead Curriculum and Learning Materials Developer',
    designation: 'Lead Curriculum and Learning Materials Developer',
    department: 'Curriculum & Learning Materials Development',
    qualification: 'M.A. English Language Teaching — University of East London, UK',
    bio: 'Nasr Ullah has been part of SPNW Educational Palace as a senior faculty member and Lead Curriculum and Materials Developer.',
    excerpt:
      'Nasr Ullah has been part of SPNW Educational Palace as a senior faculty member and Lead Curriculum and Materials Developer.',
    fullBiography: `Nasr Ullah has been part of SPNW Educational Palace as a senior faculty member and Lead Curriculum and Materials Developer. He has taught specialised classes in grammar, pronunciation, conversation, and IELTS preparation. He has also served as a lecturer at university level.

He holds a Bachelor's degree in English Linguistics from the Institute of Management Sciences, Peshawar, and a Master's degree in English Language Teaching from the University of East London, UK.

He is currently based in London and has taught English in both England and Ireland.

At SPNW Educational Palace, he serves as the Lead Curriculum and Materials Developer, overseeing the development and improvement of learning materials for all language levels, including SPNW Series A1, A2, B1, B2, C1, and C2, as well as the SPNW Series Grammar Book and SPNW Series Pronunciation Book.

His work helps provide students and teachers with structured, engaging, and consistent learning materials across all levels of English.`,
    image: '/images/directors/nasr-ullah.jpeg',
    fallbackImage: '/images/managingDirectors/nasr-ullah.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 25,
      bgSize: 'cover',
    },
  },
  {
    id: 'dir-sami-ullah',
    name: 'Sami Ullah',
    role: 'Teacher In-charge & Senior English Language Instructor',
    designation: 'Teacher In-charge & Senior English Language Instructor',
    department: 'Special Grammar | Pronunciation & Conversation',
    bio: 'Sami Ullah is a dedicated and experienced English language educator who serves as the Teacher In-charge and Senior English Language Instructor at SPNW Educational Palace.',
    excerpt:
      'Sami Ullah is a dedicated and experienced English language educator who serves as the Teacher In-charge and Senior English Language Instructor at SPNW Educational Palace.',
    fullBiography: `Sami Ullah is a dedicated and experienced English language educator who serves as the Teacher In-charge and Senior English Language Instructor at SPNW Educational Palace. He has been actively involved in English language teaching since 2019, developing extensive experience in classroom instruction, academic management, and faculty coordination.

He specializes in teaching advanced English language classes, particularly Special Grammar, Special Pronunciation, and Special Conversation, with a strong emphasis on linguistic accuracy, effective communication, and practical language application.

His teaching approach integrates modern linguistic principles, interactive learning techniques, and student-centered methodologies to help learners develop fluency, confidence, and a deeper understanding of the English language.

In addition to his teaching responsibilities, he plays a significant role in academic planning, curriculum implementation, teacher guidance, classroom supervision, and the evaluation of students' academic progress. He also contributes to maintaining teaching standards, promoting an English-speaking environment, and supporting the professional development of fellow instructors.

Through his commitment to educational excellence, effective leadership, and continuous improvement, he strives to enhance the quality of English language education and contribute to the academic growth and reputation of SPNW Educational Palace.`,
    image: '/images/teachers/sami-ullah.jpeg',
    fallbackImage: '/images/classrooms/class.jpeg',
    cropCoordinates: {
      bgX: 50,
      bgY: 18,
      bgSize: 'cover',
    },
  },
];

export const teachersPageLeadershipList: ManagingDirector[] =
  rawTeachersPageLeadershipList.map(ensureCropCoordinates);

// SECTION 3: MALE FACULTY MEMBERS — EXACTLY 24 PROFILES
export const maleFacultyList: TeacherRecord[] = [...rawMaleFacultyList]
  .sort(
    (a, b) =>
      (a.displayOrder ?? Number.MAX_SAFE_INTEGER) -
      (b.displayOrder ?? Number.MAX_SAFE_INTEGER)
  )
  .map(ensureCropCoordinates);

// SECTION 4: FEMALE FACULTY MEMBERS — EXACTLY 6 PROFILES
export const femaleFacultyList: TeacherRecord[] = rawFemaleFacultyList.map(ensureCropCoordinates);

// Combined full faculty list (30 faculty members)
export const teachersList: TeacherRecord[] = [
  ...maleFacultyList,
  ...femaleFacultyList,
];

export const verifiedTeachersList = teachersList;
