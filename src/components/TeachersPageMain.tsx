'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Home,
  ChevronRight,
  GraduationCap,
  BookOpen,
  Award,
  ArrowRight,
  Monitor,
  Headphones,
  Volume2,
  MessageCircle,
  Pen,
  FileCheck,
  Laptop,
  Code,
  Server,
  Database,
  Palette,
  Mic,
  PenTool,
  Feather,
  Users,
  User,
} from 'lucide-react';
import {
  teachersPageLeadershipList,
  maleFacultyList,
  femaleFacultyList,
  ManagingDirector,
  TeacherRecord,
  CropCoordinates,
  getCropCoordinates,
} from '@/data/teachersData';
import EnrollmentModal from '@/components/EnrollmentModal';
import TeacherProfileModal from '@/components/teachers/TeacherProfileModal';
import LeadershipBiographyModal from '@/components/teachers/LeadershipBiographyModal';
import { ApiTeacher, teachersService } from '@/services';
import { resolveMediaUrl } from '@/utils';

// =========================================================================
// HELPER: RESILIENT PROFILE IMAGE COMPONENT WITH FALLBACK & ENCODING
// =========================================================================
interface ProfileImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  cropCoordinates?: CropCoordinates;
}

function ResilientProfileImage({
  src,
  fallbackSrc,
  alt,
  priority = false,
  className = 'object-cover transition-transform duration-500 ease-out group-hover:scale-105',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw',
  cropCoordinates,
}: ProfileImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgSrc = failedSrc === src ? fallbackSrc : src;
  const crop = getCropCoordinates(cropCoordinates);

  if (!imgSrc && !fallbackSrc) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F5F8FC] via-slate-100 to-slate-200 text-[#061D35]/60">
        <div className="w-16 h-16 rounded-full bg-white border-2 border-[#F5B83D]/50 shadow-sm flex items-center justify-center mb-2">
          <User className="w-8 h-8 text-[#061D35]/60" aria-hidden="true" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#506683]">
          Photo Coming Soon
        </span>
      </div>
    );
  }

  return (
    <Image
      src={encodeURI(imgSrc || fallbackSrc)}
      alt={alt}
      fill
      sizes={sizes}
      style={{
        objectPosition: `${crop.bgX}% ${crop.bgY}%`,
      }}
      className={className}
      priority={priority}
      unoptimized
      onError={() => {
        if (src && failedSrc !== src && fallbackSrc && src !== fallbackSrc) {
          setFailedSrc(src);
        }
      }}
    />
  );
}

// =========================================================================
// HELPER: SPECIALTY ICON COMPONENT
// =========================================================================
function renderSpecialtyIcon(iconType: TeacherRecord['iconType']) {
  const iconClass = 'w-3 h-3 text-[#F5B83D] shrink-0';
  switch (iconType) {
    case 'screen':
      return <Monitor className={iconClass} />;
    case 'book':
      return <BookOpen className={iconClass} />;
    case 'headphones':
      return <Headphones className={iconClass} />;
    case 'speech':
      return <Volume2 className={iconClass} />;
    case 'chat':
      return <MessageCircle className={iconClass} />;
    case 'award':
      return <Award className={iconClass} />;
    case 'pen':
      return <Pen className={iconClass} />;
    case 'badge':
      return <FileCheck className={iconClass} />;
    case 'desktop':
      return <Laptop className={iconClass} />;
    case 'code':
      return <Code className={iconClass} />;
    case 'server':
      return <Server className={iconClass} />;
    case 'database':
      return <Database className={iconClass} />;
    case 'palette':
      return <Palette className={iconClass} />;
    case 'mic':
      return <Mic className={iconClass} />;
    case 'cap':
      return <GraduationCap className={iconClass} />;
    case 'pentool':
      return <PenTool className={iconClass} />;
    case 'quill':
      return <Feather className={iconClass} />;
    default:
      return <BookOpen className={iconClass} />;
  }
}

// Exclude temporary placeholder profiles from displayed static fallback counts
function isVerifiedNamedProfile(profile: { name: string; specialties?: string }): boolean {
  const normalizedName = profile.name.trim().toLowerCase();
  const normalizedSpecialties = (profile.specialties || '').trim().toLowerCase();
  return (
    normalizedName.length > 0 &&
    !normalizedName.startsWith('new faculty member') &&
    normalizedSpecialties !== 'profile details pending'
  );
}

function sortByDisplayOrder(a: ApiTeacher, b: ApiTeacher): number {
  const orderA = typeof a.displayOrder === 'number' ? a.displayOrder : Number.MAX_SAFE_INTEGER;
  const orderB = typeof b.displayOrder === 'number' ? b.displayOrder : Number.MAX_SAFE_INTEGER;
  return orderA - orderB;
}

function mapApiTeachersToGroups(apiTeachers: ApiTeacher[]): {
  directors: ManagingDirector[];
  maleFaculty: TeacherRecord[];
  femaleFaculty: TeacherRecord[];
} {
  const active = apiTeachers.filter((item) => item.isActive !== false);

  const apiDirectors = active
    .filter((item) => item.facultyGroup === 'director')
    .sort(sortByDisplayOrder)
    .map((item): ManagingDirector => {
      const fallback = item.fallbackImage || '/images/directors/rahmat-ullah.jpeg';
      return {
        id: item._id || item.externalId || item.name,
        name: item.name,
        role: item.role,
        designation: item.designation || item.role,
        department: item.department || '',
        qualification: item.qualification || '',
        bio: item.bio,
        excerpt: item.excerpt || item.bio,
        fullBiography: item.fullBiography || item.bio,
        image: resolveMediaUrl(item.image, fallback),
        fallbackImage: fallback,
        cropCoordinates: getCropCoordinates(item.cropCoordinates),
      };
    });

  const toFacultyRecord = (
    item: ApiTeacher,
    index: number,
    defaultGender: 'male' | 'female'
  ): TeacherRecord => {
    const fallback = item.fallbackImage || '/images/classrooms/class.jpeg';
    return {
      id: item._id || item.externalId || item.name,
      number: item.number?.trim() || String(index + 1).padStart(2, '0'),
      name: item.name,
      role: item.role,
      designation: item.designation || item.role,
      gender: item.gender || defaultGender,
      category: item.category || 'english',
      categoryLabel: item.categoryLabel || 'English Language',
      bio: item.bio,
      fullBiography: item.fullBiography || item.bio,
      specialties: item.specialties || 'General Instruction',
      qualification: item.qualification,
      image: resolveMediaUrl(item.image, fallback),
      fallbackImage: fallback,
      cropCoordinates: getCropCoordinates(item.cropCoordinates),
      iconType: (item.iconType as TeacherRecord['iconType']) || 'book',
    };
  };

  const apiMale = active
    .filter((item) => item.facultyGroup === 'male')
    .sort(sortByDisplayOrder)
    .map((item, idx) => toFacultyRecord(item, idx, 'male'));

  const apiFemale = active
    .filter((item) => item.facultyGroup === 'female')
    .sort(sortByDisplayOrder)
    .map((item, idx) => toFacultyRecord(item, idx, 'female'));

  return {
    directors: apiDirectors,
    maleFaculty: apiMale,
    femaleFaculty: apiFemale,
  };
}

// =========================================================================
// MAIN TEACHERS PAGE COMPONENT
// =========================================================================
const subscribeNoop = () => () => {};

export default function TeachersPageMain() {
  const [directors, setDirectors] = useState<ManagingDirector[]>([]);
  const [maleFaculty, setMaleFaculty] = useState<TeacherRecord[]>([]);
  const [femaleFaculty, setFemaleFaculty] = useState<TeacherRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProfile, setSelectedProfile] = useState<TeacherRecord | ManagingDirector | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [selectedDirector, setSelectedDirector] = useState<ManagingDirector | null>(null);
  const [isDirectorModalOpen, setIsDirectorModalOpen] = useState(false);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('English Language Institute');

  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const prefersReducedMotion = useReducedMotion();
  const shouldReduceMotion = isClient && Boolean(prefersReducedMotion);

  useEffect(() => {
    let isMounted = true;
    teachersService
      .list()
      .then((apiTeachers) => {
        if (!isMounted) return;
        const grouped = mapApiTeachersToGroups(apiTeachers || []);
        setDirectors(grouped.directors);
        setMaleFaculty(grouped.maleFaculty);
        setFemaleFaculty(grouped.femaleFaculty);
      })
      .catch(() => {
        if (!isMounted) return;
        // Offline / API failure fallback only
        setDirectors(teachersPageLeadershipList);
        setMaleFaculty(maleFacultyList.filter(isVerifiedNamedProfile));
        setFemaleFaculty(femaleFacultyList.filter(isVerifiedNamedProfile));
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleOpenProfile = (profile: TeacherRecord | ManagingDirector) => {
    setSelectedProfile(profile);
    setIsProfileModalOpen(true);
  };

  const handleOpenDirectorBiography = (director: ManagingDirector) => {
    setSelectedDirector(director);
    setIsDirectorModalOpen(true);
  };

  const handleEnrollClick = (courseTitle: string = 'English Language Institute') => {
    setSelectedCourse(courseTitle);
    setIsEnrollModalOpen(true);
  };

  const visibleMaleFaculty = maleFaculty.filter(isVerifiedNamedProfile);
  const visibleFemaleFaculty = femaleFaculty.filter(isVerifiedNamedProfile);
  const verifiedMaleFacultyCount = visibleMaleFaculty.length;
  const verifiedFemaleFacultyCount = visibleFemaleFaculty.length;
  const totalVerifiedProfiles =
    directors.length + verifiedMaleFacultyCount + verifiedFemaleFacultyCount;

  return (
    <div className="flex flex-col w-full bg-[#FAFBFD] text-[#061D35] selection:bg-[#F5B83D] selection:text-[#061D35]">
      {/* =========================================================================
          SECTION 1: HERO — MEET OUR TEAM (MATCHING /testimonials HERO STRUCTURE)
          ========================================================================= */}
      <section className="bg-[#061D35] text-white flex flex-col justify-end sm:min-h-[540px] lg:min-h-[600px] xl:min-h-[720px] 2xl:min-h-[820px] border-b-2 border-[#F5B83D]/50 relative overflow-hidden">
        {/* Full-Width Unfiltered Faculty Photograph — Full Frame on Mobile, Top-Aligned Full-Bleed on Desktop */}
        <div className="relative w-full aspect-[1280/751] sm:aspect-auto sm:absolute sm:inset-0 z-0">
          <Image
            src="/images/about/teacher%20lower%20section.jpeg"
            alt="SPNW Educational Palace faculty members together"
            fill
            unoptimized
            priority
            sizes="100vw"
            className="object-cover object-[50%_72%] 2xl:object-[50%_52%]"
          />
          {/* Soft Navy Gradient at Bottom Only (Behind Text on Desktop/Tablet, Keeps Faces Above Clear) */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#061D35] via-[#061D35]/78 via-45% to-transparent pointer-events-none"
          />
        </div>

        {/* Subtle Top Gold Hairline Accent */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#F5B83D]/60 to-transparent z-10 pointer-events-none"
        />

        {/* Centered Breadcrumb, Faculty Label, Heading & Description in Lower Area */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-56 sm:pb-10 lg:pt-64 lg:pb-11 xl:pt-80 xl:pb-12 relative z-10 flex flex-col items-center text-center">
          <motion.nav
            aria-label="Breadcrumb"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
            className="mb-4 sm:mb-5 flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-200"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-[#F5B83D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] rounded px-1 py-0.5"
            >
              <Home className="w-4 h-4 text-[#F5B83D]" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-[#FFC957] font-medium" aria-current="page">
              Our Team
            </span>
          </motion.nav>

          <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#082746]/90 backdrop-blur-sm text-[#F5B83D] border border-[#F5B83D]/50 mb-4 shadow-md"
            >
              <Users className="w-4 h-4 text-[#F5B83D]" aria-hidden="true" />
              <span>SPNW Educational Palace Faculty</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.15 }}
              className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.1rem] font-bold tracking-[-0.015em] text-white mb-4 leading-[1.15] drop-shadow-[0_2px_10px_rgba(6,29,53,0.85)]"
            >
              Meet Our <span className="text-[#F5B83D]">Team</span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.25 }}
              className="text-[15px] sm:text-lg text-slate-100/95 max-w-2xl mx-auto leading-[1.6] font-normal drop-shadow-[0_1px_6px_rgba(6,29,53,0.85)]"
            >
              Meet the dedicated educators and professionals who contribute to the academic excellence and success of SPNW Educational Palace.
            </motion.p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SLIM STATS ROW BELOW HERO
          ========================================================================= */}
      <section aria-label="Faculty statistics" className="bg-[#082746] text-white border-b border-[#0d3864]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-2 md:grid-cols-4">
            <div className="flex items-center justify-center gap-3 py-2.5 md:py-1 px-3 border-r border-[#F5B83D]/20 md:border-r-0">
              <span className="text-xl sm:text-2xl font-sans font-bold text-[#F5B83D]">
                {isLoading ? '—' : directors.length}
              </span>
              <span className="text-xs sm:text-sm text-slate-200 font-medium">
                Managing Directors
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 py-2.5 md:py-1 px-3 md:border-l md:border-[#F5B83D]/20">
              <span className="text-xl sm:text-2xl font-sans font-bold text-white">
                {isLoading ? '—' : verifiedMaleFacultyCount}
              </span>
              <span className="text-xs sm:text-sm text-slate-200 font-medium">
                Male Faculty Members
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 py-2.5 md:py-1 px-3 border-t border-r border-[#F5B83D]/20 md:border-t-0 md:border-r-0 md:border-l">
              <span className="text-xl sm:text-2xl font-sans font-bold text-[#F5B83D]">
                {isLoading ? '—' : verifiedFemaleFacultyCount}
              </span>
              <span className="text-xs sm:text-sm text-slate-200 font-medium">
                Female Faculty Members
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 py-2.5 md:py-1 px-3 border-t border-[#F5B83D]/20 md:border-t-0 md:border-l">
              <span className="text-xl sm:text-2xl font-sans font-bold text-white">
                {isLoading ? '—' : totalVerifiedProfiles}
              </span>
              <span className="text-xs sm:text-sm text-slate-200 font-medium">
                Total Profiles
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: EXECUTIVE LEADERSHIP — 5 PROFILES (2 FEATURED + 3 COORDINATED)
          ========================================================================= */}
      <section
        id="managing-directors"
        aria-labelledby="leadership-section-heading"
        className="relative py-16 sm:py-24 bg-[#F5F8FC] border-b border-slate-200/80 overflow-hidden"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Refined Executive Heading Area */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center justify-center gap-3 mb-3">
              <span className="w-8 sm:w-12 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#8F5E06]">
                OUR LEADERSHIP TEAM
              </span>
              <span className="w-8 sm:w-12 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
            </div>

            <h2
              id="leadership-section-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#061D35] leading-tight mb-3"
            >
              Meet Our Leadership
            </h2>

            <p className="text-base sm:text-lg font-medium text-[#506683] leading-relaxed">
              Guiding Excellence, Inspiring Success
            </p>
          </div>

          {isLoading ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
                {[0, 1].map((idx) => (
                  <div key={idx} className="h-80 rounded-2xl bg-white border border-slate-200 animate-pulse" />
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
                {[0, 1, 2].map((idx) => (
                  <div key={idx} className="h-96 rounded-2xl bg-white border border-slate-200 animate-pulse" />
                ))}
              </div>
            </div>
          ) : directors.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-[#506683]">
              No leadership profiles are currently published.
            </div>
          ) : (
            <>
              {/* TOP ROW — Two Featured Executive Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8 items-stretch mb-8 lg:mb-10">
                {directors.slice(0, 2).map((director) => (
              <article
                key={director.id}
                className="group h-full bg-white rounded-2xl border border-slate-200/90 hover:border-[#F5B83D] shadow-[0_10px_30px_rgba(6,29,53,0.07)] hover:shadow-[0_20px_45px_rgba(6,29,53,0.14)] hover:-translate-y-1 transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 overflow-hidden flex flex-col sm:flex-row relative"
              >
                {/* Left Portrait Area */}
                <div className="relative w-full sm:w-[44%] aspect-[4/3.8] sm:aspect-auto sm:min-h-[320px] bg-slate-100 overflow-hidden shrink-0 border-b sm:border-b-0 sm:border-r border-slate-200/80">
                  <ResilientProfileImage
                    src={director.image}
                    fallbackSrc={director.fallbackImage}
                    alt={`${director.name} - ${director.designation || director.role}`}
                    priority={true}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 25vw"
                    cropCoordinates={director.cropCoordinates}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-[#F5B83D] sm:hidden" />
                </div>

                {/* Right Executive Details */}
                <div className="flex flex-col flex-1 justify-between p-6 sm:p-7">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#061D35] text-[#F5B83D] text-[10px] font-bold uppercase tracking-wider mb-3">
                      <Award className="w-3 h-3 text-[#F5B83D]" aria-hidden="true" />
                      <span>Executive Leadership</span>
                    </div>

                    <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-[#061D35] group-hover:text-[#082746] leading-snug">
                      {director.name}
                    </h3>

                    <p className="mt-1 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#8F5E06]">
                      {director.designation || director.role}
                    </p>

                    <div className="w-10 h-0.5 bg-[#F5B83D] rounded-full my-3.5" aria-hidden="true" />

                    {director.department && (
                      <p className="text-xs font-bold uppercase tracking-wide text-[#061D35] mb-2">
                        {director.department}
                      </p>
                    )}

                    <p className="text-sm text-[#506683] leading-relaxed line-clamp-3">
                      {director.excerpt || director.bio}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleOpenDirectorBiography(director)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#061D35] hover:bg-[#082746] border border-[#061D35] hover:border-[#F5B83D] transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] group/btn"
                    >
                      <span>View Full Profile</span>
                      <ArrowRight className="w-4 h-4 text-[#F5B83D] group-hover/btn:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Subtle Bottom Gold Accent */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#061D35] via-[#F5B83D] to-[#061D35] opacity-90" />
              </article>
            ))}
              </div>

              {/* BOTTOM ROW — Remaining Coordinated Leadership Cards */}
              {directors.length > 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
                  {directors.slice(2).map((director, index) => {
                    const remainingCount = directors.length - 2;
                    const isTabletLastOdd =
                      remainingCount % 2 === 1 && index === remainingCount - 1;
                    return (
              <article
                key={director.id}
                className={`group h-full bg-white rounded-2xl border border-slate-200/90 hover:border-[#F5B83D] shadow-[0_8px_24px_rgba(6,29,53,0.06)] hover:shadow-[0_18px_38px_rgba(6,29,53,0.12)] hover:-translate-y-1 transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 overflow-hidden flex flex-col relative ${
                  isTabletLastOdd
                    ? 'md:col-span-2 md:w-full md:max-w-[calc(50%-0.875rem)] md:mx-auto lg:col-span-1 lg:max-w-none'
                    : ''
                }`}
              >
                {/* Portrait Container */}
                <div className="relative w-full aspect-[4/3.4] bg-slate-100 overflow-hidden shrink-0 border-b border-slate-200/80">
                  <ResilientProfileImage
                    src={director.image}
                    fallbackSrc={director.fallbackImage}
                    alt={`${director.name} - ${director.designation || director.role}`}
                    priority={true}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    cropCoordinates={director.cropCoordinates}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-col flex-1 justify-between p-6">
                  <div>
                    <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#061D35] group-hover:text-[#082746] leading-snug">
                      {director.name}
                    </h3>

                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#8F5E06] leading-snug">
                      {director.designation || director.role}
                    </p>

                    <div className="w-8 h-0.5 bg-[#F5B83D] rounded-full my-3" aria-hidden="true" />

                    {director.qualification && (
                      <div className="inline-flex items-start gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#F5F8FC] border border-slate-200/90 text-xs font-semibold text-[#061D35] mb-2.5">
                        <GraduationCap className="w-3.5 h-3.5 text-[#8F5E06] shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="leading-snug">{director.qualification}</span>
                      </div>
                    )}

                    {director.department && (
                      <p className="text-xs font-medium text-[#506683] leading-relaxed mb-2">
                        {director.department}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleOpenDirectorBiography(director)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-[#061D35] bg-[#FAFBFD] border border-slate-300 hover:border-[#F5B83D] hover:bg-[#F5B83D] hover:text-[#061D35] transition-all duration-200 shadow-xs hover:shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] group/btn"
                    >
                      <span>View Full Profile</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#061D35] group-hover/btn:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Subtle Bottom Gold Accent */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#061D35] via-[#F5B83D] to-[#061D35] opacity-85" />
              </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: MALE FACULTY MEMBERS — MODERN ACADEMIC FACULTY CARDS
          ========================================================================= */}
      <section id="male-faculty" className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Introduction */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#061D35] text-[#F5B83D] text-[11px] font-bold uppercase tracking-wider mb-3 shadow-xs">
              <Users className="w-3.5 h-3.5 text-[#F5B83D]" />
              <span>Teaching Faculty</span>
            </div>
            <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold tracking-tight text-[#061D35] leading-[1.2] mb-3">
              Male Faculty Members
            </h2>
            <div className="w-16 h-1 bg-[#F5B83D] rounded-full mx-auto mb-4" />
            <p className="text-[15px] sm:text-base text-[#506683] leading-relaxed">
              {isLoading ? 'Loading' : verifiedMaleFacultyCount} dedicated instructors and professionals with specialized knowledge in English linguistics, computer technologies, administration, and student mentoring.
            </p>
          </div>

          {/* Modern Academic Faculty Cards Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[0, 1, 2, 3].map((idx) => (
                <div key={idx} className="h-80 rounded-2xl bg-[#F5F8FC] border border-slate-200 animate-pulse" />
              ))}
            </div>
          ) : visibleMaleFaculty.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-[#F5F8FC] px-6 py-10 text-center text-sm text-[#506683]">
              No male faculty profiles are currently published.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {visibleMaleFaculty.map((teacher, index) => (
              <article
                key={teacher.id}
                className="group h-full flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 hover:border-[#F5B83D] shadow-[0_6px_22px_rgba(6,29,53,0.05)] hover:shadow-[0_16px_36px_rgba(6,29,53,0.12)] hover:-translate-y-1 transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 overflow-hidden relative"
              >
                {/* Consistent Portrait Container */}
                <div className="relative w-full aspect-[4/3.4] bg-slate-100 overflow-hidden shrink-0 border-b border-slate-100">
                  <ResilientProfileImage
                    src={teacher.image}
                    fallbackSrc={teacher.fallbackImage}
                    alt={`${teacher.name} - ${teacher.designation || teacher.role}`}
                    priority={index < 4}
                    cropCoordinates={teacher.cropCoordinates}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />

                  {/* Subtle Department Pill */}
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#061D35]/90 text-white backdrop-blur-sm border border-[#F5B83D]/35 shadow-xs z-10">
                    {teacher.category === 'english' ? (
                      <BookOpen className="w-2.5 h-2.5 text-[#F5B83D]" />
                    ) : teacher.category === 'computer' ? (
                      <Laptop className="w-2.5 h-2.5 text-[#F5B83D]" />
                    ) : (
                      <PenTool className="w-2.5 h-2.5 text-[#F5B83D]" />
                    )}
                    <span>{teacher.categoryLabel}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-sans text-[17px] font-extrabold text-[#061D35] group-hover:text-[#082746] transition-colors leading-snug">
                      {teacher.name}
                    </h3>

                    <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#8F5E06] line-clamp-1">
                      {teacher.designation || teacher.role}
                    </p>

                    <div className="w-8 h-0.5 bg-[#F5B83D] rounded-full my-3" aria-hidden="true" />

                    <p className="text-xs text-[#506683] leading-relaxed mb-4 line-clamp-2">
                      {teacher.bio}
                    </p>

                    {/* Specialty Information Area */}
                    <div className="p-2.5 rounded-xl bg-[#F5F8FC] border border-slate-200/80 mb-4 flex items-center gap-2 text-[11px] text-[#061D35] font-semibold">
                      <div className="w-5 h-5 rounded-md bg-[#061D35] text-white flex items-center justify-center shrink-0">
                        {renderSpecialtyIcon(teacher.iconType)}
                      </div>
                      <span className="truncate">{teacher.specialties}</span>
                    </div>
                  </div>

                  {/* View Profile Action */}
                  <div className="pt-3 border-t border-slate-100 mt-auto">
                    <button
                      type="button"
                      onClick={() => handleOpenProfile(teacher)}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-[#061D35] bg-[#FAFBFD] border border-slate-200 hover:border-[#F5B83D] hover:bg-[#F5B83D] hover:text-[#061D35] transition-all duration-200 shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] group/btn"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#061D35] group-hover/btn:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Subtle Bottom Gold Accent */}
                <div className="pointer-events-none h-0.5 w-full bg-gradient-to-r from-transparent via-[#F5B83D]/70 to-transparent" />
              </article>
            ))}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: FEMALE FACULTY — MODERN ACADEMIC DESIGN
          ========================================================================= */}
      <section
        id="female-faculty"
        aria-labelledby="female-faculty-heading"
        className="py-16 sm:py-24 bg-[#F5F8FC] border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Refined Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center justify-center gap-3 mb-3">
              <span className="w-8 sm:w-12 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#8F5E06]">
                OUR FACULTY
              </span>
              <span className="w-8 sm:w-12 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
            </div>

            <h2
              id="female-faculty-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[2.55rem] font-extrabold tracking-tight text-[#061D35] leading-[1.2] mb-3"
            >
              Female Faculty
            </h2>

            <p className="text-base sm:text-lg text-[#506683] leading-relaxed">
              Dedicated, experienced and inspiring educators who empower every student.
            </p>
          </div>

          {/* Responsive Cards Grid: 3 columns desktop (2 rows of 3), 2 columns tablet, 1 column mobile */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="h-96 rounded-2xl bg-white border border-slate-200 animate-pulse" />
              ))}
            </div>
          ) : visibleFemaleFaculty.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-[#506683]">
              No female faculty profiles are currently published.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {visibleFemaleFaculty.map((teacher, index) => (
              <article
                key={teacher.id}
                className="h-full group flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 hover:border-[#F5B83D] shadow-[0_8px_24px_rgba(6,29,53,0.06)] hover:shadow-[0_18px_38px_rgba(6,29,53,0.12)] hover:-translate-y-1 transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 overflow-hidden relative"
              >
                {/* Consistent Portrait Container */}
                <div className="relative w-full aspect-[4/3.3] bg-slate-100 overflow-hidden shrink-0 border-b border-slate-100">
                  <ResilientProfileImage
                    src={teacher.image}
                    fallbackSrc={teacher.fallbackImage}
                    alt={`${teacher.name} - ${teacher.designation || teacher.role}`}
                    cropCoordinates={teacher.cropCoordinates}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Department Badge */}
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#061D35]/90 text-white backdrop-blur-sm border border-[#F5B83D]/35 shadow-xs z-10">
                    {teacher.category === 'english' ? (
                      <BookOpen className="w-2.5 h-2.5 text-[#F5B83D]" />
                    ) : (
                      <PenTool className="w-2.5 h-2.5 text-[#F5B83D]" />
                    )}
                    <span>{teacher.categoryLabel}</span>
                  </div>

                  {/* Sequential Number Tag */}
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white/95 text-[#061D35] border border-slate-200 shadow-xs z-10">
                    #{teacher.number || String(index + 1).padStart(2, '0')}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex flex-col flex-1 justify-between bg-white">
                  <div>
                    <h3 className="font-sans text-[17px] font-extrabold text-[#061D35] group-hover:text-[#082746] transition-colors leading-snug">
                      {teacher.name}
                    </h3>

                    <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#8F5E06] leading-snug">
                      {teacher.designation || teacher.role}
                    </p>

                    <div className="w-8 h-0.5 bg-[#F5B83D] rounded-full my-3" aria-hidden="true" />

                    <p className="text-xs text-[#506683] leading-relaxed mb-4 line-clamp-2">
                      {teacher.bio}
                    </p>

                    {teacher.specialties && (
                      <div className="p-2.5 rounded-xl bg-[#F5F8FC] border border-slate-200/80 mb-4 flex items-center gap-2 text-[11px] text-[#061D35] font-semibold">
                        <div className="w-5 h-5 rounded-md bg-[#061D35] text-white flex items-center justify-center shrink-0">
                          {renderSpecialtyIcon(teacher.iconType)}
                        </div>
                        <span className="truncate">{teacher.specialties}</span>
                      </div>
                    )}
                  </div>

                  {/* Prominent Navy View Profile Button with Subtle Gold Accent */}
                  <div className="pt-3 border-t border-slate-100 mt-auto">
                    <button
                      type="button"
                      onClick={() => handleOpenProfile(teacher)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-[#061D35] hover:bg-[#082746] border border-[#061D35] hover:border-[#F5B83D] transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] group/btn"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#F5B83D] group-hover/btn:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Subtle Bottom Gold Accent */}
                <div className="pointer-events-none h-1 w-full bg-gradient-to-r from-[#061D35] via-[#F5B83D] to-[#061D35] opacity-85" />
              </article>
            ))}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: CLOSING SECTION — TOGETHER, WE BUILD A BETTER LEARNING FUTURE
          ========================================================================= */}
      <section className="relative bg-[#061D35] text-white overflow-hidden border-t border-[#082746] md:h-[420px] flex flex-col md:justify-center">
        {/* Full-Width Unfiltered Background Image — 260px on Mobile, Full-Bleed Banner on Desktop */}
        <div className="relative w-full h-[260px] md:h-auto md:absolute md:inset-0 z-0">
          <Image
            src="/images/gallery/17.jpg"
            alt="SPNW Educational Palace leadership, faculty, and students"
            fill
            unoptimized
            sizes="100vw"
            className="object-cover object-[50%_18%] md:object-[50%_16%]"
          />
          {/* Soft Navy Gradient Behind Left Text Area Only, Fading to Fully Clear on the Right */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,rgba(6,29,53,0.94)_0%,rgba(6,29,53,0.84)_38%,rgba(6,29,53,0.66)_54%,rgba(6,29,53,0.18)_68%,rgba(6,29,53,0)_78%)] pointer-events-none"
          />
        </div>

        {/* Content Container: Solid Navy Below Image on Mobile, Left-Aligned (~60% Width) on Desktop */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-8 relative z-10">
          <div className="w-full md:max-w-[60%] text-left flex flex-col items-start">
            {/* Heading */}
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.1 }}
              className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-[-0.015em] text-white mb-4 leading-[1.2] md:drop-shadow-[0_2px_10px_rgba(6,29,53,0.75)]"
            >
              Together, We Build a Better Learning Future
            </motion.h2>

            {/* Supporting Message */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.2 }}
              className="text-[15px] sm:text-base lg:text-[17px] text-slate-100 leading-[1.65] md:drop-shadow-[0_1px_6px_rgba(6,29,53,0.75)]"
            >
              At SPNW Educational Palace, our dedicated team works together to create a supportive, disciplined, and inspiring learning environment. Through commitment, collaboration, and quality education, we help students develop the knowledge, confidence, and skills they need for a brighter future.
            </motion.p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          LEADERSHIP BIOGRAPHY MODAL (MANAGING DIRECTORS)
          ========================================================================= */}
      <LeadershipBiographyModal
        director={selectedDirector}
        isOpen={isDirectorModalOpen}
        onClose={() => setIsDirectorModalOpen(false)}
        onInquire={(title) => handleEnrollClick(title)}
      />

      {/* =========================================================================
          PROFILE DETAIL MODAL (FACULTY)
          ========================================================================= */}
      <TeacherProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        teacher={selectedProfile}
        onEnroll={(title) => handleEnrollClick(title)}
      />

      {/* =========================================================================
          INTERACTIVE ENROLLMENT MODAL
          ========================================================================= */}
      <EnrollmentModal
        isOpen={isEnrollModalOpen}
        onClose={() => setIsEnrollModalOpen(false)}
        defaultCourse={selectedCourse}
      />
    </div>
  );
}
