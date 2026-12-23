import { Facility } from '@/types';

export const facilitiesData: Facility[] = [
  {
    id: 'smart-classrooms',
    title: 'Acoustically Treated Smart Classrooms',
    description: 'Designed for optimal focus with ergonomic seating, multimedia interactive displays, clear ambient illumination, and complete climate control throughout the Hayatabad academic session.',
    image: '/images/classroom.jpg',
    badge: 'Modern Infrastructure',
    features: [
      'Interactive digital smartboards for dynamic conceptual visualizations',
      'Ergonomic seating with individual power and note-taking desks',
      'High-clarity acoustic dispersion and low ambient noise rating',
      'Dual uninterrupted power backup (Solar & Generator systems)'
    ]
  },
  {
    id: 'science-laboratories',
    title: 'Advanced Science & Practical Laboratories',
    description: 'Fully certified laboratory stations for Physics, Chemistry, and Biology, allowing students to conduct real physical experiments and understand empirical methods required for board practicals.',
    image: '/images/lab.jpg',
    badge: 'Hands-on Learning',
    features: [
      'Standardized optical benches, spectrometers, and mechanics apparatus',
      'Precision chemical titration stations with exhaust ventilation',
      'High-resolution binocular compound microscopes and biology specimens',
      'Supervised lab safety equipment and certified laboratory assistants'
    ]
  },
  {
    id: 'academic-library',
    title: 'Comprehensive Reference Library & Study Hall',
    description: 'A serene academic sanctuary housing thousands of reference volumes, international textbooks, past 15 years entry test archives, and quiet individual reading carrels for intense exam revision.',
    image: '/images/library.jpg',
    badge: 'Quiet Study Sanctuary',
    features: [
      'Extensive catalog of standard textbooks, past paper compilations & notes',
      'Dedicated silent study pods for uninterrupted concentration',
      'Digital inquiry terminal for past test questions and answer keys',
      'Extended opening hours during peak board and entry test seasons'
    ]
  },
  {
    id: 'hayatabad-campus',
    title: 'Disciplined & Accessible Hayatabad Campus',
    description: 'Situated in an easily accessible sector of Hayatabad, Peshawar, offering a secure, monitored, and peaceful academic campus environment with designated parent reception areas.',
    image: '/images/campus.jpg',
    badge: 'Prime Location',
    features: [
      '24/7 security surveillance and gated entry checkpoint',
      'Dedicated counseling offices for parent-faculty academic consultations',
      'Comfortable student cafeteria with hygienic refreshments',
      'Spacious on-site vehicle and student pick-and-drop management'
    ]
  }
];
