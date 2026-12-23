export type GalleryCategory =
  | 'all'
  | 'classrooms'
  | 'events'
  | 'students'
  | 'teachers'
  | 'campus';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  categories: GalleryCategory[];
  image: string;
  description: string;
  location?: string;
  objectPosition?: string;
}

export interface GalleryFilterTab {
  id: GalleryCategory;
  label: string;
}

export const galleryFilters: GalleryFilterTab[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'events', label: 'Events & Ceremonies' },
  { id: 'students', label: 'Students & Graduates' },
  { id: 'teachers', label: 'Faculty & Leadership' },
  { id: 'campus', label: 'Campus Life' },
  { id: 'classrooms', label: 'Academics & Learning' },
];

export const galleryHeroImage = '/images/gallery/firstimage gallary.jpeg';
export const gallerySecondImage = '/images/gallery/second-image-gallery.jpeg';

export const galleryItems: GalleryItem[] = [
  {
    id: 'spnw-gallery-1',
    title: 'Grand Certificate & Convocation Ceremony',
    caption: 'Certificate Awarding',
    category: 'events',
    categories: ['events', 'students', 'teachers', 'campus'],
    image: '/images/gallery/1.jpg',
    description: 'Senior management and faculty presenting verified completion certificates to distinguished graduates on stage.',
    location: 'Main Auditorium, SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-2',
    title: 'Distinction Certificate Conferment',
    caption: 'Student Distinction',
    category: 'students',
    categories: ['students', 'events', 'teachers'],
    image: '/images/gallery/2.jpg',
    description: 'Celebrating high-performing learners for their academic diligence and English fluency milestones with the faculty team.',
    location: 'Auditorium Stage'
  },
  {
    id: 'spnw-gallery-3',
    title: 'Graduate Convocation Milestone',
    caption: 'Graduate Milestone',
    category: 'students',
    categories: ['students', 'events', 'classrooms'],
    image: '/images/gallery/3.jpg',
    description: 'Male graduate in blue convocation regalia receiving his official SPNW Educational Palace diploma folder on stage alongside senior faculty members and peers.',
    location: 'Convocation Stage'
  },
  {
    id: 'spnw-gallery-4',
    title: 'Graduation Honours & Diploma Distribution',
    caption: 'Graduation Honours',
    category: 'events',
    categories: ['events', 'students', 'teachers'],
    image: '/images/gallery/4.jpg',
    description: 'Honoring top achievers in Language and Computer Information Technology diploma programs with executive faculty members.',
    location: 'Executive Stage'
  },
  {
    id: 'spnw-gallery-5',
    title: 'Certificate of Excellence Handover',
    caption: 'Excellence Handover',
    category: 'teachers',
    categories: ['teachers', 'events', 'students'],
    image: '/images/gallery/5.jpg',
    description: 'Faculty mentors and managing directors congratulating graduating course batches at the Hayatabad campus.',
    location: 'Main Auditorium'
  },
  {
    id: 'spnw-gallery-6',
    title: 'Student Diligence & Merit Award',
    caption: 'Merit Recognition',
    category: 'students',
    categories: ['students', 'events', 'teachers'],
    image: '/images/gallery/6.jpg',
    description: 'Inspiring young scholars and acknowledging their dedication to personal confidence, English communication, and technical skills.',
    location: 'Auditorium Stage'
  },
  {
    id: 'spnw-gallery-7',
    title: 'High-Achiever Convocation Honour',
    caption: 'High Achiever',
    category: 'events',
    categories: ['events', 'students', 'teachers', 'campus'],
    image: '/images/gallery/7.jpg',
    description: 'Special medal and credential presentation to dedicated students completing rigorous multi-month training tracks.',
    location: 'Campus Stage'
  },
  {
    id: 'spnw-gallery-8',
    title: 'Outstanding Milestone Certificate Presentation',
    caption: 'Milestone Award',
    category: 'students',
    categories: ['students', 'events', 'teachers'],
    image: '/images/gallery/8.jpg',
    description: 'Graduate scholar wearing convocation regalia while receiving official honors before faculty and peers.',
    location: 'Main Auditorium'
  },
  {
    id: 'spnw-gallery-9',
    title: 'Language & IT Course Graduate Recognition',
    caption: 'Graduate Recognition',
    category: 'events',
    categories: ['events', 'students', 'teachers', 'classrooms'],
    image: '/images/gallery/9.jpg',
    description: 'Leadership and senior instructors celebrating another batch successfully qualifying for higher academic and career pursuits.',
    location: 'Convocation Hall'
  },
  {
    id: 'spnw-gallery-10',
    title: 'Proud Family & Student Milestone on Stage',
    caption: 'Celebration Moment',
    category: 'campus',
    categories: ['campus', 'students', 'events'],
    image: '/images/gallery/10.jpg',
    description: 'Heartwarming moment on stage highlighting the supportive family environment fostered by SPNW Educational Palace.',
    location: 'Auditorium Stage'
  },
  {
    id: 'spnw-gallery-11',
    title: 'Young Talent & Junior Scholar Recognition',
    caption: 'Junior Scholar',
    category: 'students',
    categories: ['students', 'events', 'classrooms'],
    image: '/images/gallery/11.jpg',
    description: 'Young student recognized on stage for exceptional enthusiasm, language acquisition, and foundational computer expertise.',
    location: 'Main Stage'
  },
  {
    id: 'spnw-gallery-12',
    title: 'Academic Excellence Certificate Presentation',
    caption: 'Excellence Certificate',
    category: 'events',
    categories: ['events', 'students', 'teachers'],
    image: '/images/gallery/12.jpg',
    description: 'Presentation of course completion credentials signed and verified by SPNW institute directors.',
    location: 'Executive Stage'
  },
  {
    id: 'spnw-gallery-13',
    title: 'Graduate Mentorship & Honour Ceremony',
    caption: 'Faculty Mentorship',
    category: 'teachers',
    categories: ['teachers', 'students', 'events'],
    image: '/images/gallery/13.jpg',
    description: 'Instructors standing alongside graduating students celebrating months of focused classroom learning and skill development.',
    location: 'Main Auditorium'
  },
  {
    id: 'spnw-gallery-14',
    title: 'Senior Leadership Presenting SPNW Credential',
    caption: 'Leadership Award',
    category: 'teachers',
    categories: ['teachers', 'events', 'students'],
    image: '/images/gallery/14.jpg',
    description: 'Managing directors handing over prestigious institute certificates to graduates with warmest regards for future careers.',
    location: 'Convocation Stage'
  },
  {
    id: 'spnw-gallery-15',
    title: 'Certificate of Course Completion Ceremony',
    caption: 'Course Completion',
    category: 'students',
    categories: ['students', 'events', 'classrooms'],
    image: '/images/gallery/15.jpg',
    description: 'Recognizing successful graduation from Spoken English, IELTS preparation, and advanced computer application courses.',
    location: 'Auditorium Stage'
  },
  {
    id: 'spnw-gallery-16',
    title: 'Academic Diligence & Distinction Honour',
    caption: 'Distinction Honour',
    category: 'events',
    categories: ['events', 'students', 'campus'],
    image: '/images/gallery/16.jpg',
    description: 'Ceremony honoring persistent dedication, excellent attendance, and top test scores across academic modules.',
    location: 'SPNW Hall'
  },
  {
    id: 'spnw-gallery-17',
    title: 'Female Scholar Recognition on Main Stage',
    caption: 'Female Scholar Award',
    category: 'students',
    categories: ['students', 'events', 'teachers', 'campus'],
    image: '/images/gallery/17.jpg',
    description: 'Dignitaries and senior faculty honoring accomplished female scholars achieving high fluency and career-ready certifications.',
    location: 'Main Auditorium Stage'
  },
  {
    id: 'spnw-gallery-18',
    title: 'Student Convocation Certificate Award',
    caption: 'Convocation Award',
    category: 'students',
    categories: ['students', 'events', 'teachers'],
    image: '/images/gallery/18.jpg',
    description: 'Proud student in graduation robe and medal receiving the official SPNW leatherette certificate binder.',
    location: 'Convocation Stage'
  },
  {
    id: 'spnw-gallery-19',
    title: 'Diploma Distribution at Campus Auditorium',
    caption: 'Diploma Distribution',
    category: 'events',
    categories: ['events', 'students', 'campus'],
    image: '/images/gallery/19.jpg',
    description: 'Memorable campus celebration reflecting the collaborative spirit and student-first culture of SPNW Hayatabad.',
    location: 'Main Auditorium'
  },
  {
    id: 'spnw-gallery-20',
    title: 'Leadership & Mentors with Outstanding Graduate',
    caption: 'Mentor Pride',
    category: 'teachers',
    categories: ['teachers', 'students', 'events', 'campus'],
    image: '/images/gallery/20.jpg',
    description: 'Teachers and directors gathering together to honor a student who demonstrated exceptional leadership and academic growth.',
    location: 'Executive Stage'
  },
  {
    id: 'spnw-gallery-21',
    title: 'Certificate of Achievement Handover',
    caption: 'Achievement Handover',
    category: 'students',
    categories: ['students', 'events', 'classrooms'],
    image: '/images/gallery/21.jpg',
    description: 'Celebrating high pass rates and practical skill competencies in computer literacy and professional English communication.',
    location: 'Campus Stage'
  },
  {
    id: 'spnw-gallery-22',
    title: 'Distinction Award Presentation',
    caption: 'Distinction Award',
    category: 'events',
    categories: ['events', 'students', 'teachers'],
    image: '/images/gallery/22.jpg',
    description: 'Executive leadership presenting medals and merit certificates during the annual SPNW academic convocation.',
    location: 'Main Auditorium'
  },
  {
    id: 'spnw-gallery-23',
    title: 'Grand Convocation Stage Recognition',
    caption: 'Grand Convocation',
    category: 'campus',
    categories: ['campus', 'events', 'students', 'teachers'],
    image: '/images/gallery/23.jpg',
    description: 'The SPNW leadership and faculty assembly commemorating another graduating class ready to make a positive impact in the world.',
    location: 'Main Stage, SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-24',
    title: 'SPNW Academic Excellence & Trophy Award Ceremony',
    caption: 'Excellence Trophy & Certification',
    category: 'events',
    categories: ['events', 'students'],
    image: '/images/hero/hero1.jpeg',
    description: 'Distinguished students receiving official course completion certificates and the SPNW academic trophy before the institute banner.',
    location: 'Main Presentation Hall, SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-25',
    title: 'Youth Scholars & Academic Aspirations',
    caption: 'Future Achievers',
    category: 'students',
    categories: ['students', 'classrooms'],
    image: '/images/gallery/child.jpeg',
    description: 'Dedicated young scholars ready for their English language and academic studies with course textbooks and notebooks.',
    location: 'Academic Department, SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-26',
    title: 'SPNW Grand Convocation Assembly',
    caption: 'Graduation Class Assembly',
    category: 'events',
    categories: ['events', 'students', 'teachers', 'campus'],
    image: galleryHeroImage,
    description: 'Graduating students in academic gowns and mortarboards gathered with the managing directors and teaching faculty in the celebration hall.',
    location: 'Main Auditorium, SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-27',
    title: 'Graduation Celebration & Victory Cheers',
    caption: 'Graduation Celebration',
    category: 'events',
    categories: ['events', 'students', 'teachers'],
    image: gallerySecondImage,
    description: 'Faculty, mentors, and graduates celebrating achievement and successful completion of educational programmes.',
    location: 'SPNW Convocation Auditorium'
  },
  {
    id: 'spnw-gallery-28',
    title: 'Class Result Celebration with Students and Teachers',
    caption: 'Class Result Celebration',
    category: 'students',
    categories: ['students', 'events', 'teachers', 'classrooms'],
    image: '/images/gallery/class result.jpeg',
    description: 'Students and teachers gathered at SPNW Educational Palace to celebrate class results and academic progress together.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-29',
    title: 'Student Achievement and Class Result Gathering',
    caption: 'Achievement Gathering',
    category: 'events',
    categories: ['events', 'students', 'teachers', 'campus'],
    image: '/images/gallery/class result.jpeg',
    description: 'A group of SPNW students and faculty members marking class achievements in a proud and supportive learning environment.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-30',
    title: 'Student Achievement and Certificate Ceremony',
    caption: 'Student Achievement',
    category: 'students',
    categories: ['students', 'events', 'teachers', 'classrooms'],
    image: '/images/gallery/24.jpeg',
    description: 'Students and faculty gathered at SPNW Educational Palace to celebrate academic achievements and awards.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-32',
    title: 'Level Four Result Celebration',
    caption: 'Level Four Result',
    category: 'events',
    categories: ['events', 'students', 'teachers', 'campus'],
    image: '/images/hero/hero2.jpeg',
    description: 'SPNW students and teachers celebrating the Level Four results, highlighting progress, teamwork, and academic accomplishment.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-33',
    title: 'Classroom Achievement Gathering',
    caption: 'Classroom Achievement',
    category: 'students',
    categories: ['students', 'classrooms', 'events'],
    image: '/images/gallery/25.jpeg',
    description: 'Students gathered with their instructor to celebrate learning and academic achievements.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-34',
    title: 'Graduates Celebrating Achievement',
    caption: 'Graduate Celebration',
    category: 'events',
    categories: ['events', 'students', 'teachers'],
    image: '/images/gallery/26.jpeg',
    description: 'SPNW students and faculty celebrating course achievements together.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-35',
    title: 'Student Certificate Recognition',
    caption: 'Certificate Recognition',
    category: 'students',
    categories: ['students', 'events', 'teachers'],
    image: '/images/gallery/27.jpeg',
    description: 'Students and faculty gathered for a certificate and achievement recognition.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-36',
    title: 'Students and Faculty Achievement Gathering',
    caption: 'Achievement Gathering',
    category: 'classrooms',
    categories: ['classrooms', 'students', 'teachers', 'campus'],
    image: '/images/gallery/28.jpeg',
    description: 'SPNW learners and faculty members pictured together at the institute.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-37',
    title: 'Student Awards and Achievement Gathering',
    caption: 'Student Awards',
    category: 'events',
    categories: ['events', 'students', 'teachers', 'campus'],
    image: '/images/gallery/29.jpeg',
    description: 'SPNW students and faculty gathered with awards to celebrate student achievements.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-38',
    title: 'Student Trophy and Medal Presentation',
    caption: 'Trophy Presentation',
    category: 'events',
    categories: ['events', 'students', 'teachers'],
    image: '/images/gallery/30.webp',
    description: 'Faculty members presenting a gold trophy to a medal-winning student before the SPNW Educational Palace banner.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-39',
    title: 'Result Sheet and Trophy Recognition',
    caption: 'Result Sheet Award',
    category: 'students',
    categories: ['students', 'events', 'teachers'],
    image: '/images/gallery/31.webp',
    description: 'SPNW faculty members presenting an official result sheet and achievement trophy to an honoured student.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-40',
    title: 'Classroom Achievement and Medal Gathering',
    caption: 'Classroom Recognition',
    category: 'classrooms',
    categories: ['classrooms', 'students', 'teachers', 'events'],
    image: '/images/gallery/34.webp',
    description: 'Students and their instructor gathered in a classroom with medals, trophies, and SPNW recognition folders.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-41',
    title: 'Student Honours and Certificate Group',
    caption: 'Student Honours',
    category: 'students',
    categories: ['students', 'events', 'campus'],
    image: '/images/gallery/35.webp',
    description: 'A group of SPNW students pictured before the institute banner with their certificates, medals, and achievement trophies.',
    location: 'SPNW Educational Palace'
  },
  {
    id: 'spnw-gallery-42',
    title: 'Convocation Stage with Certificate Folders and Medals',
    caption: 'Convocation Stage',
    category: 'events',
    categories: ['events', 'campus'],
    image: '/images/gallery/convocation-stage-certificates.webp',
    description: 'SPNW certificate folders and medal boxes arranged on the convocation stage table before the gathered audience in the auditorium.',
    location: 'Main Auditorium, SPNW Educational Palace'
  }
];

export const homepageGalleryItems: GalleryItem[] = [
  {
    id: 'spnw-home-classroom',
    title: 'Classroom Learning & Student Recognition',
    caption: 'Classroom Learning',
    category: 'classrooms',
    categories: ['classrooms', 'students'],
    image: '/images/gallery/25.jpeg',
    description: 'Students seated at classroom desks with their SPNW instructor and learning displays celebrating academic progress.',
    location: 'SPNW Classroom, Hayatabad',
    objectPosition: 'object-[center_22%]',
  },
  {
    id: 'spnw-home-computer-lab',
    title: 'Computer & IT Training Laboratory',
    caption: 'Computer & IT Training',
    category: 'campus',
    categories: ['campus', 'classrooms'],
    image: '/images/computer-courses/ms-word.webp',
    description: 'Dedicated SPNW Educational Palace computer lab equipped with individual desktop workstations for practical IT training.',
    location: 'Computer Lab, SPNW Educational Palace',
    objectPosition: 'object-center',
  },
  {
    id: 'spnw-home-convocation',
    title: 'Grand Convocation & Certification Ceremony',
    caption: 'Convocation Ceremony',
    category: 'events',
    categories: ['events', 'students'],
    image: '/images/hero/hero1.jpeg',
    description: 'Graduating students in academic gowns holding official SPNW completion certificate folders before the institute banner.',
    location: 'Main Presentation Hall, SPNW',
    objectPosition: 'object-[center_62%]',
  },
  {
    id: 'spnw-home-certificate-award',
    title: 'Female Scholar Certificate Award',
    caption: 'Certificate Awards',
    category: 'students',
    categories: ['students', 'events', 'teachers'],
    image: '/images/gallery/17.jpg',
    description: 'Senior leadership and faculty presenting an official SPNW Educational Palace diploma folder to an accomplished female graduate.',
    location: 'Convocation Stage, SPNW',
    objectPosition: 'object-[center_22%]',
  },
  {
    id: 'spnw-home-achievements',
    title: 'Medals, Trophies & Student Distinction',
    caption: 'Student Achievements',
    category: 'students',
    categories: ['students', 'events'],
    image: '/images/gallery/26.jpeg',
    description: 'High-achieving SPNW students displaying gold medals, achievement trophies, and academic certificates.',
    location: 'SPNW Educational Palace',
    objectPosition: 'object-[center_20%]',
  },
  {
    id: 'spnw-home-campus',
    title: 'Class Result Celebration & Mentorship',
    caption: 'Campus Activities',
    category: 'campus',
    categories: ['campus', 'students', 'teachers'],
    image: '/images/gallery/class result.jpeg',
    description: 'Students and faculty gathered in the SPNW hall to celebrate class results and academic milestones together.',
    location: 'SPNW Educational Palace, Hayatabad',
    objectPosition: 'object-[center_25%]',
  },
];
