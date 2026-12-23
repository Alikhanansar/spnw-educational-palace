'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Check, ChevronRight, Laptop, Users } from 'lucide-react';
import {
  CoursesHeroIllustration,
  CtaGraduationIllustration,
} from '@/components/courses/CoursesHeroVisuals';

interface MainCourseCategoryCard {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  href: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  icon: 'book' | 'laptop' | 'users';
}

const mainCourseCategories: MainCourseCategoryCard[] = [
  {
    id: 'english-language',
    title: 'English Language',
    tagline: 'Speak • Read • Write • Excel',
    description:
      'Improve your English skills with expert teaching and modern methods.',
    features: [
      'Grammar & Conversation',
      'IELTS / PTE / TOEFL Preparation',
      'Advanced English',
    ],
    href: '/courses/english',
    image: '/images/courses/compter images/ielts.webp',
    imageAlt:
      'English language study desk with academic books, reading comprehension workbooks, and notebook at SPNW Educational Palace',
    imagePosition: 'object-center',
    icon: 'book',
  },
  {
    id: 'computer',
    title: 'Computer',
    tagline: 'Learn • Build • Grow',
    description:
      'Get hands-on training in essential computer skills and modern technologies.',
    features: [
      'Programming & Web Development',
      'MS Office & Digital Skills',
      'IT & Computer Basics',
    ],
    href: '/courses/computer',
    image: '/images/courses/compter images/dit.webp',
    imageAlt:
      'Computer training workstation with dual monitors showing code and network diagrams at SPNW Educational Palace',
    imagePosition: 'object-center',
    icon: 'laptop',
  },
  {
    id: 'tuition-classes',
    title: 'Tuition Classes',
    tagline: 'Learn Better • Score Higher',
    description:
      'Personalized tuition classes for better understanding and results.',
    features: [
      'All Subjects Support',
      'Exam Preparation',
      'Homework Help',
    ],
    href: '/courses/tuition',
    image: '/images/courses/tuition-classes.webp',
    imageAlt:
      'Teacher guiding school students with textbooks and notebooks in SPNW Educational Palace tuition classroom',
    imagePosition: 'object-[center_22%]',
    icon: 'users',
  },
];

function renderCardBadgeIcon(icon: MainCourseCategoryCard['icon']) {
  const cls = 'w-6 h-6 text-white';
  switch (icon) {
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'laptop':
      return <Laptop className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
  }
}

export default function CoursesPageMain() {
  const shouldReduceMotion = useReducedMotion();

  const handleScrollToCourses = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('main-courses');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div className="flex flex-col w-full bg-white text-[#0B1B3D] font-sans selection:bg-[#F5C542] selection:text-[#0B1B3D]">
      {/* =====================================================================
          SECTION 1 — PREMIUM HERO SECTION
          ===================================================================== */}
      <section
        aria-label="Our Courses Hero"
        className="relative overflow-hidden bg-[#0B1B3D] text-white"
      >
        {/* Subtle Gold Decorative Accents */}
        <div className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#F5C542]/10 blur-3xl" />
        <div className="pointer-events-none absolute top-10 right-1/4 h-72 w-72 rounded-full bg-[#1E3A8A]/25 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content (Appears first on mobile & left on desktop) */}
            <div className="lg:col-span-6 order-1 flex flex-col items-start">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
                className="inline-flex items-center gap-3 mb-4"
              >
                <span className="w-8 h-[2px] bg-[#F5C542]" aria-hidden="true" />
                <span className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#F5C542]">
                  LEARN &bull; PRACTICE &bull; EXCEL
                </span>
              </motion.div>

              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : 0.06 }}
                className="font-sans text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.12] mb-5"
              >
                Our Courses
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : 0.12 }}
                className="text-base sm:text-lg text-slate-200 leading-[1.7] max-w-xl mb-8"
              >
                At SPNW Educational Palace, we offer high-quality courses to help you build skills, achieve your goals, and create a brighter future.
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : 0.18 }}
              >
                <a
                  href="#main-courses"
                  onClick={handleScrollToCourses}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F5C542] hover:bg-[#FFD35C] text-[#0B1B3D] font-bold text-sm sm:text-[15px] shadow-[0_10px_25px_rgba(245,197,66,0.28)] hover:shadow-[0_12px_30px_rgba(245,197,66,0.38)] active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B3D] group"
                >
                  <span>Explore Our Courses</span>
                  <ChevronRight className="w-4 h-4 stroke-[2.75] text-[#0B1B3D] group-hover:translate-x-0.5 transition-transform motion-reduce:transform-none" aria-hidden="true" />
                </a>
              </motion.div>
            </div>

            {/* Right Visual (Educational Books & Graduation Cap) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: shouldReduceMotion ? 0 : 0.1 }}
              className="lg:col-span-6 order-2 flex items-center justify-center"
            >
              <CoursesHeroIllustration />
            </motion.div>
          </div>
        </div>

        {/* Refined Curved White & Gold Wave Divider */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 leading-none z-10">
          <svg
            viewBox="0 0 1440 84"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full h-10 sm:h-14 lg:h-[72px] block"
            aria-hidden="true"
          >
            <path
              d="M0 44C260 80 510 10 760 28C1010 46 1235 76 1440 24V84H0V44Z"
              fill="#F5C542"
            />
            <path
              d="M0 52C260 86 510 18 760 36C1010 54 1235 84 1440 34V84H0V52Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 — MAIN COURSES SECTION
          ===================================================================== */}
      <section
        id="main-courses"
        aria-labelledby="main-courses-heading"
        className="bg-white py-14 sm:py-20 lg:py-24 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Section Header */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
          >
            <div className="inline-flex items-center justify-center gap-3 mb-3">
              <span className="w-10 sm:w-14 h-px bg-[#F5C542]" aria-hidden="true" />
              <span className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#8F5E06]">
                OUR MAIN COURSES
              </span>
              <span className="w-10 sm:w-14 h-px bg-[#F5C542]" aria-hidden="true" />
            </div>

            <h2
              id="main-courses-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-[#0B1B3D] leading-tight"
            >
              Choose Your Course
            </h2>

            <p className="mt-3 text-base sm:text-lg text-[#64748B] leading-relaxed">
              We focus on three key areas to support your learning journey.
            </p>
          </motion.div>

          {/* Three Equal-Height Course Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
            {mainCourseCategories.map((course, index) => (
              <motion.article
                key={course.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className={`group flex flex-col h-full bg-white rounded-2xl border border-[#E5E7EB] shadow-[0_8px_28px_rgba(11,27,61,0.06)] hover:shadow-[0_18px_40px_rgba(11,27,61,0.12)] hover:border-[#F5C542]/70 hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 transition-all duration-300 overflow-hidden ${
                  index === 2
                    ? 'md:col-span-2 md:w-full md:max-w-[calc(50%-0.875rem)] md:mx-auto lg:col-span-1 lg:max-w-none'
                    : ''
                }`}
              >
                {/* Cover Image */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#F8FAFC] shrink-0">
                  <Image
                    src={encodeURI(course.image)}
                    alt={course.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover ${course.imagePosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100`}
                  />
                </div>

                {/* Overlapping Circular Navy Icon Badge */}
                <div className="relative z-10 -mt-7 mx-auto w-14 h-14 rounded-full bg-[#0B1B3D] border-4 border-white shadow-md flex items-center justify-center shrink-0">
                  {renderCardBadgeIcon(course.icon)}
                </div>

                {/* Card Content */}
                <div className="flex flex-col flex-1 px-6 sm:px-7 pt-4 pb-7 text-center">
                  <h3 className="font-sans text-[1.35rem] sm:text-2xl font-extrabold text-[#0B1B3D] tracking-tight leading-snug">
                    {course.title}
                  </h3>

                  <p className="mt-1.5 text-sm font-semibold text-[#8F5E06] tracking-wide">
                    {course.tagline}
                  </p>

                  <p className="mt-3 text-[15px] text-[#64748B] leading-relaxed">
                    {course.description}
                  </p>

                  {/* Three Feature Bullet Points */}
                  <ul className="mt-5 pt-5 border-t border-[#E5E7EB] space-y-2.5 text-left w-full max-w-[280px] mx-auto">
                    {course.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm font-medium text-[#0B1B3D]">
                        <span
                          className="mt-0.5 w-5 h-5 rounded-full bg-[#F5C542] text-[#0B1B3D] flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                        </span>
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Centered Navy Pill Button */}
                  <div className="mt-auto pt-7 flex justify-center">
                    <Link
                      href={course.href}
                      className="inline-flex items-center justify-center gap-1.5 px-7 py-2.5 rounded-full bg-[#0B1B3D] hover:bg-[#142C5E] text-white text-sm font-semibold shadow-sm hover:shadow-md active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C542] focus-visible:ring-offset-2 group/btn"
                    >
                      <span>Learn More</span>
                      <ChevronRight
                        className="w-4 h-4 text-[#F5C542] group-hover/btn:translate-x-0.5 transition-transform motion-reduce:transform-none"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 — BOTTOM CTA BANNER
          ===================================================================== */}
      <section
        aria-labelledby="courses-cta-heading"
        className="bg-[#F8FAFC] py-12 sm:py-16 lg:py-20 border-t border-[#E5E7EB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
            className="relative rounded-2xl bg-[#0B1B3D] text-white px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-11 shadow-[0_20px_45px_rgba(11,27,61,0.18)] border border-[#183166] overflow-hidden"
          >
            {/* Subtle Gold Decorative Accents */}
            <div className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#F5C542] to-transparent opacity-80" />
            <div className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#F5C542]/10 blur-3xl" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 lg:gap-10">
              {/* Left: Graduation Cap & Diploma Illustration */}
              <div className="hidden sm:flex items-center justify-center shrink-0">
                <CtaGraduationIllustration />
              </div>

              {/* Center: Heading & Supporting Text */}
              <div className="flex-1 text-center md:text-left">
                <h2
                  id="courses-cta-heading"
                  className="font-sans text-2xl sm:text-[1.75rem] lg:text-[2rem] font-extrabold tracking-tight text-white leading-snug"
                >
                  Start Your Learning Journey with SPNW
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mx-auto md:mx-0">
                  Be a part of our academic family and achieve your goals.
                </p>
              </div>

              {/* Right: Gold CTA Button */}
              <div className="w-full sm:w-auto flex justify-center md:justify-end shrink-0">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#F5C542] hover:bg-[#FFD35C] text-[#0B1B3D] font-bold text-sm sm:text-base shadow-[0_10px_24px_rgba(245,197,66,0.28)] hover:shadow-[0_14px_30px_rgba(245,197,66,0.4)] active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B3D] group"
                >
                  <span>Enroll Now</span>
                  <ChevronRight
                    className="w-4 h-4 stroke-[2.75] text-[#0B1B3D] group-hover:translate-x-0.5 transition-transform motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
