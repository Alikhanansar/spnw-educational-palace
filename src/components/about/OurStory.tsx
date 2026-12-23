'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

const subscribeNoop = () => () => {};

const programmes = [
  {
    title: 'English Language Courses',
    description:
      'Developing effective communication skills, fluency, confidence, and proficiency in English.',
  },
  {
    title: 'Computer Courses',
    description:
      'Equipping learners with essential digital knowledge and practical computer skills for the modern world.',
  },
  {
    title: 'Calligraphy & Handwriting',
    description:
      'Promoting artistic expression, creativity, and excellence in written presentation.',
  },
  {
    title: 'Tuition Classes',
    description:
      'Providing academic guidance and support to strengthen students’ understanding and academic performance.',
  },
];

export default function OurStory() {
  const [classroomImgSrc, setClassroomImgSrc] = useState('/images/gallery/29.jpeg');
  const fallbackClassroomImg = '/images/about/spnw-building-about-2026.jpeg';
  const prefersReducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const shouldReduceMotion = isClient && Boolean(prefersReducedMotion);

  return (
    <section
      id="about-institute"
      className="scroll-mt-20 bg-white py-16 sm:py-24 lg:py-28 relative overflow-hidden"
      aria-labelledby="about-institute-heading"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Left Column: Authentic Classroom Photograph (5 cols on lg) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={shouldReduceMotion ? { opacity: 1, x: 0 } : undefined}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-5 relative w-full lg:sticky lg:top-28"
          >
            {/* Elegant outer frame with rounded corners and subtle gold border */}
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              {/* Subtle gold accent frame layer */}
              <div className="rounded-[2.25rem] border-2 border-[#D49B28]/50 bg-white p-2.5 sm:p-3 shadow-xl shadow-[#061D35]/08 transition-all duration-300 motion-reduce:transition-none hover:border-[#D49B28]/80 hover:shadow-2xl">
                <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] bg-slate-100">
                  <Image
                    src={classroomImgSrc}
                    alt="Authentic learning environment at SPNW Educational Palace, Hayatabad, Peshawar"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center transition-transform duration-500 ease-out hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
                    onError={() => {
                      if (classroomImgSrc !== fallbackClassroomImg) {
                        setClassroomImgSrc(fallbackClassroomImg);
                      }
                    }}
                  />
                  {/* Subtle edge overlay for polish */}
                  <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-black/5" />
                </div>
              </div>

              {/* Decorative subtle gold corner details */}
              <div className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-28 w-28 rounded-br-[2.5rem] border-b-2 border-r-2 border-[#F5B83D]/40 hidden sm:block" />
              <div className="pointer-events-none absolute -top-3 -left-3 -z-10 h-20 w-20 rounded-tl-[2rem] border-t-2 border-l-2 border-[#F5B83D]/30 hidden sm:block" />
            </div>
          </motion.div>

          {/* Right Column: Official Content & Details (7 cols on lg) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={shouldReduceMotion ? { opacity: 1, x: 0 } : undefined}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col"
          >
            {/* Small Label: OUR INSTITUTE */}
            <div className="flex items-center gap-2.5 mb-3.5">
              <span className="w-6 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#8F5E06]">
                OUR INSTITUTE
              </span>
            </div>

            {/* Main Heading */}
            <h2
              id="about-institute-heading"
              className="font-sans text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-[-0.015em] text-[#061D35] leading-[1.2] mb-6"
            >
              About SPNW <span className="text-[#8F5E06]">Educational Palace</span>
            </h2>

            {/* Narrative Paragraphs */}
            <div className="space-y-4 text-[15px] sm:text-[17px] leading-[1.7] text-[#4B6078]">
              <p>
                Established in May 2003, SPNW Educational Palace stands as a symbol of educational
                excellence, commitment, and continuous growth. With a vision to empower individuals
                through quality education and practical skills, we have been dedicated to shaping
                confident, knowledgeable, and capable learners for over two decades.
              </p>

              <p>
                Under the visionary leadership of our Chairman, Mr. Rahmat Ullah, SPNW Educational
                Palace has continued to create an educational environment where learning goes beyond
                textbooks, skills turn into opportunities, and ambitions are transformed into
                achievements.
              </p>

              <p>
                We believe that education is not merely about acquiring knowledge; it is about
                developing confidence, unlocking potential, building character, and preparing
                individuals to meet the challenges of an ever-changing world.
              </p>

              {/* Programmes Subsection */}
              <div className="pt-2">
                <p className="font-semibold text-[#061D35] text-base sm:text-lg mb-3">
                  To fulfill this vision, we offer a diverse range of educational programmes, including:
                </p>

                <ul className="space-y-3.5 pl-1">
                  {programmes.map((prog) => (
                    <li key={prog.title} className="flex items-start gap-3">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#F5B83D]" />
                      <p className="text-[15px] sm:text-[16.5px] leading-[1.7] text-[#4B6078]">
                        <strong className="font-semibold text-[#061D35]">{prog.title}:</strong>{' '}
                        {prog.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="pt-1">
                At SPNW Educational Palace, every learner matters, every achievement counts, and
                every step forward represents a new possibility. Our commitment is to provide
                quality education, inspire lifelong learning, and help individuals discover the best
                version of their potential.
              </p>

              <p>
                More than an educational institute, SPNW Educational Palace is a place where
                knowledge meets opportunity, confidence meets capability, and dreams begin their
                journey towards reality.
              </p>

              {/* Concluding Institute Tagline */}
              <div className="pt-3">
                <div className="rounded-xl border-l-4 border-[#F5B83D] bg-[#F5F8FC] p-4 sm:p-5 shadow-xs">
                  <p className="font-sans text-lg sm:text-xl font-bold tracking-[-0.01em] leading-snug text-[#061D35]">
                    SPNW Educational Palace — Building Skills, Inspiring Confidence, Shaping Tomorrow.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
