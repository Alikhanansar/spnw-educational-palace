'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { instituteInfo } from '@/data/instituteData';

interface EditorialCourseCategory {
  id: string;
  title: string;
  description: string;
  examples: string[];
  image: string;
  fallbackImage: string;
  imageAlt: string;
  imagePosition: string;
  href: string;
  ctaLabel: string;
}

const editorialCourseCategories: EditorialCourseCategory[] = [
  {
    id: 'english-language',
    title: 'English Language',
    description:
      'Develop confident communication, improve your fluency and strengthen your command of English.',
    examples: [
      'Beginner to Advanced English',
      'IELTS & PTE',
      'Duolingo English Test',
      'Grammar & Conversation',
    ],
    image: '/images/home/english-language.webp',
    fallbackImage: '/images/home/english-language.webp',
    imageAlt: 'Group of SPNW Educational Palace English language students and instructors gathered inside a classroom beneath the institute banner',
    imagePosition: 'object-[center_25%]',
    href: '/courses/english',
    ctaLabel: 'Explore English Programs',
  },
  {
    id: 'computer-it',
    title: 'Computer & IT',
    description:
      'Build practical digital skills and explore opportunities in technology and the modern digital workplace.',
    examples: [
      'Digital Skills',
      'Web Development',
      'AI Tools',
      'Freelancing',
    ],
    image: '/images/home/program-computer.webp',
    fallbackImage: '/images/home/program-computer.webp',
    imageAlt: 'Computer and information technology laboratory with desktop workstations',
    imagePosition: 'object-center',
    href: '/courses/computer',
    ctaLabel: 'Explore Computer Programs',
  },
  {
    id: 'tuition-classes',
    title: 'Tuition Classes',
    description:
      'Strengthen academic foundations through structured lessons, guided learning and individual attention.',
    examples: [
      'Academic Support',
      'Subject Learning',
      'Exam Preparation',
    ],
    image: '/images/home/tuition-classes.webp',
    fallbackImage: '/images/home/tuition-classes.webp',
    imageAlt: 'Instructor guiding students with open textbooks and notebooks around classroom desks in front of a whiteboard during a tuition class',
    imagePosition: 'object-center',
    href: '/courses/tuition',
    ctaLabel: 'Explore Tuition Classes',
  },
];

function EditorialCardImage({
  src,
  fallbackSrc,
  alt,
  imagePosition,
}: {
  src: string;
  fallbackSrc: string;
  alt: string;
  imagePosition: string;
}) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = encodeURI(failed ? fallbackSrc : src);

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      fill
      loading="lazy"
      sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 44px), 384px"
      className={`object-cover ${imagePosition}`}
      onError={() => {
        if (!failed) {
          setFailed(true);
        }
      }}
    />
  );
}

export default function CoursesPreview() {
  const rawDigits = instituteInfo.whatsapp.replace(/[^0-9]/g, '');
  const whatsappDigits = rawDigits.startsWith('0') ? `92${rawDigits.slice(1)}` : rawDigits;
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    'Hello SPNW Educational Palace! I am interested in enrolling for a course.'
  )}`;

  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="relative py-16 sm:py-24 bg-[#F5F8FC] text-[#061D35] font-sans overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading — Centered on mobile, left-aligned on desktop */}
        <div className="max-w-2xl mb-10 sm:mb-14 text-center md:text-left mx-auto md:mx-0">
          <div className="inline-flex items-center justify-center md:justify-start gap-2.5 mb-3">
            <span className="w-6 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8F5E06]">
              LEARN &bull; GROW &bull; ACHIEVE
            </span>
          </div>

          <h2
            id="courses-heading"
            className="font-sans text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#061D35] leading-[1.16]"
          >
            Explore Our Learning Programs
          </h2>

          <p className="mt-3.5 text-[15px] sm:text-lg text-[#475569] leading-[1.65]">
            Discover practical learning opportunities designed to develop your knowledge, skills and confidence.
          </p>
        </div>

        {/* Three Editorial Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {editorialCourseCategories.map((category, index) => (
            <Link
              key={category.id}
              href={category.href}
              className={`group flex flex-col h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F5F8FC] ${
                index === 2
                  ? 'md:col-span-2 md:w-full md:max-w-[calc(50%-0.875rem)] md:mx-auto lg:col-span-1 lg:max-w-none'
                  : ''
              }`}
            >
              <article className="flex flex-col flex-1 h-full bg-white rounded-2xl border border-slate-200/90 shadow-[0_8px_26px_rgba(6,29,53,0.06)] group-hover:shadow-[0_18px_40px_rgba(6,29,53,0.12)] group-hover:border-[#F5B83D]/80 group-hover:-translate-y-1 motion-reduce:group-hover:translate-y-0 transition-all duration-300 overflow-hidden">
                {/* Landscape Photograph — Equal Aspect Ratio, Original Quality */}
                <div className="relative w-full aspect-[16/9] bg-slate-100 overflow-hidden shrink-0">
                  <EditorialCardImage
                    src={category.image}
                    fallbackSrc={category.fallbackImage}
                    alt={category.imageAlt}
                    imagePosition={category.imagePosition}
                  />
                </div>

                {/* Editorial Card Content */}
                <div className="flex flex-col flex-1 p-6 sm:p-7">
                  <h3 className="font-sans text-xl sm:text-[1.4rem] font-extrabold text-[#061D35] tracking-tight leading-snug">
                    {category.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#475569] leading-[1.65]">
                    {category.description}
                  </p>

                  {/* Concise Course Examples (max 4, up to 2 rows) */}
                  <ul
                    aria-label={`${category.title} highlights`}
                    className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5 sm:gap-2"
                  >
                    {category.examples.map((example) => (
                      <li
                        key={example}
                        className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F5F8FC] border border-slate-200/80 text-[11px] sm:text-xs font-semibold text-[#061D35] whitespace-nowrap"
                      >
                        {example}
                      </li>
                    ))}
                  </ul>

                  {/* Gold Editorial CTA Row pinned to bottom */}
                  <div className="mt-auto pt-6">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-[#8F5E06] group-hover:text-[#724A04] transition-colors">
                      <span>{category.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#F5B83D] group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0 transition-transform duration-200"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Explore All Courses Navy CTA Banner */}
        <div className="mt-12 sm:mt-14 rounded-2xl bg-[#061D35] text-white px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14 shadow-[0_18px_40px_rgba(6,29,53,0.14)] border border-[#0d2d4f] relative overflow-hidden">
          <div
            className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-[#F5B83D] to-transparent opacity-85"
            aria-hidden="true"
          />

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7 lg:gap-10 text-center lg:text-left">
            <div className="max-w-2xl mx-auto lg:mx-0">
              <h3 className="font-sans text-2xl sm:text-3xl lg:text-[2rem] font-extrabold tracking-tight text-white leading-snug">
                Not sure which program is right for you?
              </h3>
              <p className="mt-2.5 text-base sm:text-lg text-slate-200 leading-relaxed">
                Tell us your goal and we&apos;ll recommend the right course.
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2">
                {editorialCourseCategories.map((category) => (
                  <Link
                    key={category.id}
                    href={category.href}
                    className="text-xs sm:text-sm font-semibold text-[#F5B83D] hover:text-[#FFC957] underline underline-offset-4 decoration-[#F5B83D]/50 hover:decoration-[#FFC957] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] rounded-sm"
                  >
                    {category.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-end gap-3.5 w-full lg:w-auto shrink-0">
              <Link
                href="/courses"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] text-sm sm:text-[15px] font-bold shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#061D35] group whitespace-nowrap"
              >
                <span>Explore All Courses</span>
                <ArrowRight
                  className="w-4 h-4 text-[#061D35] group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0 transition-transform duration-200"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#F5B83D]/80 bg-transparent hover:bg-[#F5B83D]/10 hover:border-[#FFC957] text-white text-sm sm:text-[15px] font-bold active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061D35] whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#F5B83D]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
