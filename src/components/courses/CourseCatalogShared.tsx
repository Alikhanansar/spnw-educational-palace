'use client';

import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { useAccessibleOverlay } from '@/hooks/useAccessibleOverlay';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Code,
  Compass,
  Database,
  FileText,
  Globe,
  GraduationCap,
  Home,
  Laptop,
  Layers,
  Monitor,
  Palette,
  Pen,
  PenTool,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import { CourseItem, ExamPreparationItem } from '@/data/spnwOfficialCoursesData';

// -----------------------------------------------------------------------------
// RESILIENT COURSE IMAGE
// -----------------------------------------------------------------------------
export interface ResilientCourseImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function ResilientCourseImage({
  src,
  fallbackSrc = '/images/courses/compter images/hero_classroom_student.jpg',
  alt,
  fill = false,
  width,
  height,
  className = 'object-contain',
  sizes,
  priority = false,
}: ResilientCourseImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === src;
  const resolvedSrc = encodeURI(hasError ? fallbackSrc : src);

  if (fill) {
    return (
      <Image
        src={resolvedSrc}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized
        className={className}
        onError={() => {
          if (!hasError && fallbackSrc) {
            setFailedSrc(src);
          }
        }}
      />
    );
  }

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      width={width || 200}
      height={height || 80}
      priority={priority}
      unoptimized
      className={className}
      onError={() => {
        if (!hasError && fallbackSrc) {
          setFailedSrc(src);
        }
      }}
    />
  );
}

// -----------------------------------------------------------------------------
// ICON HELPERS
// -----------------------------------------------------------------------------
export function renderDisciplineIcon(name: string, className: string = 'w-4 h-4') {
  switch (name) {
    case 'cap':
      return <GraduationCap className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'volume':
      return <Volume2 className={className} />;
    case 'pentool':
      return <PenTool className={className} />;
    case 'mic':
      return <Monitor className={className} />;
    case 'screen':
      return <Monitor className={className} />;
    case 'laptop':
      return <Laptop className={className} />;
    case 'filetext':
      return <FileText className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'database':
      return <Database className={className} />;
    case 'palette':
      return <Palette className={className} />;
    case 'code':
      return <Code className={className} />;
    case 'server':
      return <Server className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'pen':
      return <Pen className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
    case 'trending':
      return <TrendingUp className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'check':
    default:
      return <CheckCircle2 className={className} />;
  }
}

// -----------------------------------------------------------------------------
// COURSE CATEGORY HEADER & SUBNAV
// -----------------------------------------------------------------------------
const categoryTabs = [
  { href: '/courses', label: 'All Categories' },
  { href: '/courses/english', label: 'English Language' },
  { href: '/courses/computer', label: 'Computer' },
  { href: '/courses/tuition', label: 'Tuition Classes' },
];

export function CategoryHero({
  activeRoute,
  breadcrumbLabel,
  eyebrow,
  title,
  highlight,
  description,
  heroImage,
  heroImageAlt,
  heroBgPosition = 'center 25%',
  heroVariant = 'standard',
}: {
  activeRoute: '/courses/english' | '/courses/computer' | '/courses/tuition';
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  heroBgPosition?: string;
  heroVariant?: 'standard' | 'english' | 'computer';
}) {
  const isEnglishHero = heroVariant === 'english';

  const breadcrumbNav = (
    <nav
      aria-label="Breadcrumb"
      className="inline-flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white bg-[#0B1B3D]/75 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-white/20 mb-6"
    >
      <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#F5C542] transition-colors">
        <Home className="w-4 h-4 text-[#F5C542]" />
        <span>Home</span>
      </Link>
      <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
      <Link href="/courses" className="hover:text-[#F5C542] transition-colors">
        Courses
      </Link>
      <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
      <span className="text-[#F5C542] font-semibold" aria-current="page">
        {breadcrumbLabel}
      </span>
    </nav>
  );

  const categoryNavButtons = (
    <div className="flex flex-wrap items-center gap-2.5" role="navigation" aria-label="Course Categories">
      {categoryTabs.map((tab) => {
        const isActive = tab.href === activeRoute;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={isActive ? 'page' : undefined}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C542] ${
              isActive
                ? 'bg-[#F5C542] text-[#0B1B3D] shadow-md'
                : 'bg-[#0B1B3D]/80 backdrop-blur-xs text-white hover:bg-[#0B1B3D] border border-white/30 shadow-sm'
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );

  if (heroVariant === 'computer') {
    return (
      <section
        aria-label={heroImageAlt}
        className="relative overflow-hidden bg-[#0B1B3D] text-white border-b border-[#162C5C] sm:min-h-[640px] lg:min-h-[620px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[290px] sm:inset-0 sm:h-full z-0 lg:left-[38%]"
        >
          <Image
            src={encodeURI(heroImage)}
            alt={heroImageAlt}
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 62vw"
            className="object-cover"
            style={{ objectPosition: heroBgPosition }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3D] via-[#0B1B3D]/40 via-35% to-transparent sm:hidden" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-0 z-[1] bg-gradient-to-t from-[#0B1B3D] via-[#0B1B3D]/88 via-52% to-transparent lg:bg-gradient-to-r lg:from-[#0B1B3D] lg:via-[#0B1B3D]/90 lg:via-45% lg:to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex sm:min-h-[640px] lg:min-h-[620px] flex-col justify-end lg:justify-center pt-56 sm:pt-64 pb-10 sm:pb-12 lg:py-20">
          <div>{breadcrumbNav}</div>

          <div className="max-w-2xl lg:max-w-xl">
            <div className="inline-flex items-center gap-2.5 mb-4 bg-[#0B1B3D]/75 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-[#F5C542]/40">
              <span className="w-6 h-[2px] bg-[#F5C542]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5C542]">
                {eyebrow}
              </span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight text-white leading-[1.15] mb-4 [text-shadow:0_2px_14px_rgba(11,27,61,0.95),0_1px_4px_rgba(0,0,0,0.9)]">
              {title} <span className="text-[#F5C542]">{highlight}</span>
            </h1>
            <p className="text-base sm:text-lg font-medium text-white leading-relaxed max-w-2xl [text-shadow:0_2px_12px_rgba(11,27,61,0.95),0_1px_4px_rgba(0,0,0,0.9)]">
              {description}
            </p>
          </div>

          <div className="mt-8">{categoryNavButtons}</div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label={heroImageAlt}
      className={`relative overflow-hidden bg-[#0B1B3D] text-white border-b border-[#162C5C] ${
        isEnglishHero ? 'sm:min-h-[590px] lg:min-h-[620px]' : ''
      }`}
    >
      {/* Background Image: full 16:9 uncropped header image on mobile (<sm); full-height background on sm+ */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 z-0 aspect-[16/9] sm:aspect-auto sm:inset-0 ${
          isEnglishHero ? 'md:left-[30%]' : ''
        }`}
      >
        <Image
          src={encodeURI(heroImage)}
          alt={heroImageAlt}
          fill
          priority
          sizes={isEnglishHero ? '(max-width: 767px) 100vw, 70vw' : '100vw'}
          className="object-cover"
          style={{ objectPosition: heroBgPosition }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3D] via-[#0B1B3D]/35 via-30% to-transparent sm:hidden" />
      </div>

      {isEnglishHero && (
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-0 z-[1] bg-gradient-to-t from-[#0B1B3D]/95 via-[#0B1B3D]/70 to-[#0B1B3D]/40 md:bg-gradient-to-r md:from-[#0B1B3D] md:via-[#0B1B3D]/85 md:via-45% md:to-[#0B1B3D]/5"
        />
      )}

      <div
        className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-48 pb-10 sm:py-16 lg:py-20 ${
          isEnglishHero
            ? 'flex flex-col justify-end sm:min-h-[590px] sm:justify-center sm:py-14 lg:min-h-[620px] lg:py-20'
            : ''
        }`}
      >
        <div>{breadcrumbNav}</div>

        <div className={isEnglishHero ? 'max-w-2xl' : 'max-w-3xl'}>
          <div className="inline-flex items-center gap-2.5 mb-4 bg-[#0B1B3D]/75 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-[#F5C542]/40">
            <span className="w-6 h-[2px] bg-[#F5C542]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5C542]">
              {eyebrow}
            </span>
          </div>
          <h1
            className={`font-sans text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight text-white leading-[1.15] mb-4 ${
              isEnglishHero ? 'text-3xl leading-[1.12] sm:text-5xl lg:text-6xl' : '[text-shadow:0_2px_14px_rgba(11,27,61,0.95),0_1px_4px_rgba(0,0,0,0.9)]'
            }`}
          >
            {title} <span className="text-[#F5C542]">{highlight}</span>
          </h1>
          <p
            className={`text-base sm:text-lg font-medium text-white leading-relaxed max-w-2xl ${
              isEnglishHero ? 'text-white/90' : '[text-shadow:0_2px_12px_rgba(11,27,61,0.95),0_1px_4px_rgba(0,0,0,0.9)]'
            }`}
          >
            {description}
          </p>
        </div>

        <div className="mt-8">{categoryNavButtons}</div>
      </div>
    </section>
  );
}

// -----------------------------------------------------------------------------
// DETAILED COURSE CARD
// -----------------------------------------------------------------------------
export interface CourseCardItemProps {
  course: CourseItem;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onOpenModal: () => void;
}

export function CourseCardItem({ course, isExpanded, onToggleExpand, onOpenModal }: CourseCardItemProps) {
  return (
    <div className="bg-white border border-slate-200/90 hover:border-[#F5B83D]/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group h-full">
      <div>
        <div className="relative w-full aspect-square bg-[#061D35] overflow-hidden">
          {course.image ? (
            <ResilientCourseImage
              src={course.image}
              fallbackSrc={course.fallbackImage || '/images/courses/compter images/hero_classroom_student.jpg'}
              alt={course.imageAlt || course.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-center opacity-100 transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : null}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            {course.category ? (
              <span className="text-[11px] font-bold uppercase tracking-wider bg-[#061D35]/90 text-[#F5B83D] border border-[#F5B83D]/40 px-2.5 py-1 rounded-full backdrop-blur-sm">
                {course.category}
              </span>
            ) : (
              <span />
            )}
            <div className="w-8 h-8 rounded-full bg-[#061D35]/80 text-[#F5B83D] flex items-center justify-center backdrop-blur-sm border border-white/20">
              {renderDisciplineIcon(course.iconName, 'w-4 h-4')}
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 border-t border-[#F5B83D]/50 bg-[#061D35]/95 px-4 py-3">
            {course.subtitle ? <span className="text-xs font-bold text-[#FFC957] block mb-1">{course.subtitle}</span> : null}
            <h3 className="font-sans text-lg sm:text-xl font-bold text-white leading-tight">{course.name}</h3>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-slate-600 text-sm leading-relaxed">{course.shortSummary}</p>

          {isExpanded ? (
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-4">
              <div className="bg-[#FAFBFD] border border-slate-200/80 rounded-2xl p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                <span className="font-bold text-[#061D35] block mb-1.5 uppercase text-[11px] tracking-wider">Full Description</span>
                {course.fullDescription}
              </div>

              {course.practiceAreas && course.practiceAreas.length > 0 ? (
                <div className="bg-[#FAFBFD] border border-slate-200/80 rounded-2xl p-4">
                  <span className="font-bold text-[#061D35] block mb-2 uppercase text-[11px] tracking-wider">Students Practise</span>
                  <div className="flex flex-wrap gap-1.5">
                    {course.practiceAreas.map((area) => (
                      <span key={area} className="text-[11px] font-medium bg-[#061D35] text-[#FFC957] px-2.5 py-1 rounded-md">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {course.learningOutcomes && course.learningOutcomes.length > 0 ? (
                <div className="bg-[#F5F8FC] border border-slate-200/80 rounded-2xl p-4">
                  <span className="font-bold text-[#061D35] block mb-2 uppercase text-[11px] tracking-wider">Learning Outcomes</span>
                  <ul className="space-y-1.5">
                    {course.learningOutcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#F5B83D] shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {course.benefits && course.benefits.length > 0 ? (
                <div className="bg-[#F5F8FC] border border-slate-200/80 rounded-2xl p-4">
                  <span className="font-bold text-[#061D35] block mb-2 uppercase text-[11px] tracking-wider">Key Benefits</span>
                  <ul className="space-y-1.5">
                    {course.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#F5B83D] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {course.audienceNote ? (
                <div className="bg-[#FAFBFD] border border-slate-200/80 rounded-2xl p-3 text-sm text-slate-600">
                  <span className="font-bold text-[#061D35] block mb-0.5">Target Scope</span>
                  {course.audienceNote}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <div className="p-5 sm:p-6 pt-0 mt-auto">
        <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleExpand}
            className="w-full sm:w-1/2 py-2.5 px-3 rounded-xl border border-slate-200 text-slate-700 hover:text-[#061D35] hover:border-[#061D35] font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>{isExpanded ? 'Less Details' : 'Course Details'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={onOpenModal}
            className="w-full sm:w-1/2 py-2.5 px-3 rounded-xl bg-[#061D35] hover:bg-[#082746] text-[#F5B83D] font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
          >
            <span>Explore Course</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function SimpleCourseGrid({
  courses,
  expandedCourseIds,
  onToggleExpand,
  onOpenModal,
}: {
  courses: CourseItem[];
  expandedCourseIds: Record<string, boolean>;
  onToggleExpand: (id: string) => void;
  onOpenModal: (course: CourseItem) => void;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course) => (
        <CourseCardItem
          key={course.id}
          course={course}
          isExpanded={!!expandedCourseIds[course.id]}
          onToggleExpand={() => onToggleExpand(course.id)}
          onOpenModal={() => onOpenModal(course)}
        />
      ))}
    </div>
  );
}

export function CategoryBlock({
  title,
  description,
  courses,
  expandedCourseIds,
  onToggleExpand,
  onOpenModal,
  id,
}: {
  title: string;
  description?: string;
  courses: CourseItem[];
  expandedCourseIds: Record<string, boolean>;
  onToggleExpand: (id: string) => void;
  onOpenModal: (course: CourseItem) => void;
  id?: string;
}) {
  return (
    <div id={id} className="scroll-mt-24">
      <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <h3 className="font-sans text-2xl sm:text-[1.75rem] font-bold tracking-[-0.01em] leading-snug text-[#061D35]">{title}</h3>
          {description ? <p className="mt-2 text-[15px] sm:text-base text-[#475569] max-w-3xl leading-relaxed">{description}</p> : null}
        </div>
      </div>
      <SimpleCourseGrid
        courses={courses}
        expandedCourseIds={expandedCourseIds}
        onToggleExpand={onToggleExpand}
        onOpenModal={onOpenModal}
      />
    </div>
  );
}

export function ExamCardItem({
  exam,
  isExpanded,
  onToggleExpand,
  onInquire,
}: {
  exam: ExamPreparationItem;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onInquire: () => void;
}) {
  return (
    <article className="bg-[#FAFBFD] border border-slate-200 hover:border-[#F5B83D] rounded-3xl overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-all duration-300 group">
      {exam.image ? (
        <div className="relative h-32 sm:h-36 bg-[#FAFBFD] shrink-0">
          <ResilientCourseImage
            src={exam.image}
            fallbackSrc="/images/courses/compter images/Courses3.jpeg"
            alt={exam.imageAlt || exam.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center"
          />
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#061D35] bg-[#F5B83D] px-2.5 py-1 rounded-full">{exam.code}</span>
            <span className="text-[10px] font-semibold text-white bg-[#061D35]/95 px-2.5 py-1 rounded-full border border-white/25 shadow-xs">{exam.badge}</span>
          </div>
        </div>
      ) : (
        <div className="px-4 sm:px-5 pt-4 flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#061D35] bg-[#F5B83D] px-2.5 py-1 rounded-full">{exam.code}</span>
          <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded-full border border-slate-200">{exam.badge}</span>
        </div>
      )}
      <div className="p-4 sm:p-5 flex flex-col flex-1 min-h-0">
        <h3 className="font-sans text-base sm:text-lg font-bold text-[#061D35] group-hover:text-[#8F5E06] transition-colors leading-snug">{exam.name}</h3>
        <p className={`mt-2 text-sm text-[#475569] leading-relaxed ${isExpanded ? '' : 'line-clamp-3'}`}>
          {exam.description}
        </p>
        {isExpanded && exam.versions && exam.versions.length > 0 ? (
          <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#061D35] mb-1.5">Versions</p>
            <div className="flex flex-wrap gap-1.5">
              {exam.versions.map((ver) => (
                <span key={ver} className="text-[11px] font-medium bg-[#F5F8FC] text-slate-700 border border-slate-200 px-2 py-0.5 rounded-md">{ver}</span>
              ))}
            </div>
          </div>
        ) : null}
        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onToggleExpand}
            className="text-xs font-semibold text-[#061D35] hover:text-[#8F5E06] transition-colors inline-flex items-center gap-1 cursor-pointer"
          >
            {isExpanded ? 'Hide details' : 'View details'}
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          {!isExpanded && exam.versions && exam.versions.length > 0 ? (
            <span className="text-[11px] text-slate-500">{exam.versions.length} version{exam.versions.length > 1 ? 's' : ''}</span>
          ) : null}
        </div>
        <div className="mt-4 pt-4 border-t border-slate-200/80 mt-auto">
          <button
            type="button"
            onClick={onInquire}
            className="w-full py-2.5 px-3 rounded-xl bg-[#061D35] hover:bg-[#082746] text-[#F5B83D] font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
          >
            <span>Inquire for Preparation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

// -----------------------------------------------------------------------------
// COURSE DETAIL MODAL
// -----------------------------------------------------------------------------
export function CourseDetailModal({
  course,
  isOpen,
  onClose,
  onEnroll,
}: {
  course: CourseItem | null;
  isOpen: boolean;
  onClose: () => void;
  onEnroll: (courseName: string) => void;
}) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useAccessibleOverlay({
    isOpen: Boolean(isOpen && course),
    onClose,
    containerRef: dialogRef,
    initialFocusRef: closeButtonRef,
  });

  if (!isOpen || !course || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-[#061D35]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 sm:h-56 bg-[#061D35] shrink-0">
          {course.image ? (
            <ResilientCourseImage
              src={course.image}
              fallbackSrc={course.fallbackImage || '/images/courses/compter images/hero_classroom_student.jpg'}
              alt={course.imageAlt || course.name}
              fill
              className="object-contain object-center opacity-80"
              sizes="(max-width: 768px) 100vw, 672px"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-[#061D35] via-[#061D35]/40 to-transparent" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
            aria-label="Close course details"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-5 right-5">
            {course.category ? (
              <span className="text-[11px] font-bold uppercase tracking-wider bg-[#F5B83D] text-[#061D35] px-2.5 py-0.5 rounded-full mb-2 inline-block">
                {course.category}
              </span>
            ) : null}
            <h2 id="course-modal-title" className="font-sans text-xl sm:text-2xl font-bold text-white leading-snug">
              {course.name}
            </h2>
            {course.subtitle ? <p className="text-sm text-[#FFC957] font-semibold mt-1">{course.subtitle}</p> : null}
          </div>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#061D35] mb-2.5 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[#F5B83D]" />
              <span>Course Overview</span>
            </h3>
            <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">{course.fullDescription}</p>
          </div>

          {course.practiceAreas && course.practiceAreas.length > 0 ? (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#061D35] mb-2.5 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-[#F5B83D]" />
                <span>Students Practise</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {course.practiceAreas.map((area) => (
                  <span key={area} className="text-xs font-semibold bg-[#061D35] text-[#FFC957] border border-[#F5B83D]/30 px-3 py-1 rounded-lg">{area}</span>
                ))}
              </div>
            </div>
          ) : null}

          {course.learningOutcomes && course.learningOutcomes.length > 0 ? (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#061D35] mb-3 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#F5B83D]" />
                <span>Learning Outcomes</span>
              </h3>
              <div className="bg-[#F5F8FC] border border-slate-200/80 rounded-2xl p-5">
                <ul className="space-y-2.5">
                  {course.learningOutcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#F5B83D] shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          {course.benefits && course.benefits.length > 0 ? (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#061D35] mb-3 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#F5B83D]" />
                <span>Key Course Benefits</span>
              </h3>
              <div className="bg-[#FAFBFD] border border-slate-200/80 rounded-2xl p-5">
                <ul className="space-y-2">
                  {course.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#F5B83D] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          {course.audienceNote ? (
            <div className="bg-[#FAFBFD] border border-slate-200/80 rounded-2xl p-4 text-sm text-slate-700">
              <span className="font-bold text-[#061D35] block mb-1">Target Scope</span>
              {course.audienceNote}
            </div>
          ) : null}
        </div>

        <div className="bg-slate-50 border-t border-slate-200 p-4 sm:p-5 flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEnroll(course.name);
            }}
            className="px-6 py-2.5 rounded-xl bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] font-bold text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Enroll in this Course</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
