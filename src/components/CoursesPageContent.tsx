'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Course } from '@/types';
import {
  BookOpen,
  Laptop,
  Sparkles,
  Clock,
  Calendar,
  CheckCircle2,
  UserCheck,
  ArrowRight,
  MessageCircle,
  FileText,
  X,
  MapPin,
  Terminal,
  Languages,
  Layers
} from 'lucide-react';

interface CoursesPageContentProps {
  courses: Course[];
}

type FilterOption = 'all' | 'english' | 'computer';

export default function CoursesPageContent({ courses }: CoursesPageContentProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('all');
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<Course | null>(null);

  // Verified English Course from data
  const englishCourses = courses.filter((c) => c.category === 'Language & Skills');
  const verifiedEnglishCourse = englishCourses[0] || courses.find(c => c.id === 'ielts-english-mastery');

  // Verified Computer Course from data
  const computerCourses = courses.filter((c) => c.category === 'Computer Science');
  const verifiedComputerCourse = computerCourses[0] || courses.find(c => c.id === 'python-cs-foundations');

  // Secondary academic courses (Board & Entry Test)
  const academicCourses = courses.filter((c) => ['Entry Test', 'Intermediate (F.Sc)', 'Matriculation'].includes(c.category));

  return (
    <div className="w-full">

      {/* =========================================================================
          FILTER NAVIGATION BAR (All Courses | English Language | Computer Courses)
          ========================================================================= */}
      <div className="sticky top-[72px] sm:top-[76px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3.5 px-4 sm:px-6 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">

          <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto justify-center sm:justify-start">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1 hidden md:inline">
              Select Institute:
            </span>

            {/* Filter: All Courses */}
            <button
              type="button"
              onClick={() => setSelectedFilter('all')}
              className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] ${selectedFilter === 'all'
                ? 'bg-[#0B1730] text-[#F4CF72] shadow-md border border-[#D4A017]/40 ring-1 ring-[#D4A017]/30'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
            >
              <Layers className="w-3.5 h-3.5 text-[#D4A017]" />
              <span>All Courses</span>
            </button>

            {/* Filter: English Language */}
            <button
              type="button"
              onClick={() => setSelectedFilter('english')}
              className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] ${selectedFilter === 'english'
                ? 'bg-[#13264A] text-[#F4CF72] shadow-md border border-[#D4A017]/40 ring-1 ring-[#D4A017]/30'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#D4A017]" />
              <span>English Language</span>
            </button>

            {/* Filter: Computer Courses */}
            <button
              type="button"
              onClick={() => setSelectedFilter('computer')}
              className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] ${selectedFilter === 'computer'
                ? 'bg-[#0B1730] text-[#F4CF72] shadow-md border border-[#D4A017]/40 ring-1 ring-[#D4A017]/30'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
            >
              <Laptop className="w-3.5 h-3.5 text-[#D4A017]" />
              <span>Computer Courses</span>
            </button>
          </div>

          {/* Current View Status Tag */}
          <div className="text-xs text-slate-500 font-medium hidden sm:block">
            {selectedFilter === 'all' && (
              <span>Viewing: <strong className="text-[#0B1730]">Both Distinct Institutes</strong></span>
            )}
            {selectedFilter === 'english' && (
              <span>Viewing: <strong className="text-[#13264A]">English Language Institute Only</strong></span>
            )}
            {selectedFilter === 'computer' && (
              <span>Viewing: <strong className="text-[#0B1730]">Computer Institute Only</strong></span>
            )}
          </div>

        </div>
      </div>

      {/* =========================================================================
          AREA 1 — ENGLISH LANGUAGE INSTITUTE
          ========================================================================= */}
      {(selectedFilter === 'all' || selectedFilter === 'english') && (
        <section
          id="english-institute"
          className="py-16 sm:py-24 bg-white transition-opacity duration-300"
          aria-labelledby="english-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">

            {/* Area Header */}
            <div className="max-w-3xl mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#13264A] text-[#F4CF72] border border-[#D4A017]/40 mb-3 shadow-sm">
                <Languages className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>Area 1 • English Language Institute</span>
              </div>

              <h2 id="english-heading" className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B1730] leading-tight">
                English Language Courses
              </h2>

              <p className="font-serif text-xl sm:text-2xl font-semibold text-[#D4A017] mt-1 mb-3">
                “Build Confidence in English.”
              </p>

              <p className="text-base text-slate-600 leading-relaxed">
                Dedicated instruction designed to develop articulate speech, grammatical accuracy, professional communication, and certified IELTS Academic band performance under experienced language mentors.
              </p>
            </div>

            {/* English Courses Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

              {/* Left Column: Verified Course Card (7 cols) */}
              <div className="lg:col-span-7 flex flex-col justify-between bg-[#F8FAFD] rounded-3xl p-7 sm:p-9 border-2 border-[#13264A]/15 shadow-navy-card hover:border-[#D4A017]/60 transition-all duration-300">
                {verifiedEnglishCourse ? (
                  <div>
                    {/* Top Metadata */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#13264A] text-[#F4CF72] border border-[#D4A017]/30">
                        <BookOpen className="w-3.5 h-3.5 text-[#D4A017]" />
                        <span>Language & Skills</span>
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        Code: {verifiedEnglishCourse.code}
                      </span>
                    </div>

                    {/* Course Title */}
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1730] leading-snug mb-2">
                      {verifiedEnglishCourse.title}
                    </h3>

                    {/* Tagline */}
                    <p className="text-sm font-medium text-[#13264A] mb-4">
                      {verifiedEnglishCourse.tagline}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {verifiedEnglishCourse.description}
                    </p>

                    {/* Schedule Metrics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white border border-slate-200 text-xs text-slate-700 mb-6 shadow-sm">
                      <div>
                        <span className="text-slate-400 block mb-0.5">Duration</span>
                        <div className="flex items-center gap-1.5 font-semibold text-[#0B1730]">
                          <Clock className="w-3.5 h-3.5 text-[#D4A017]" />
                          <span>{verifiedEnglishCourse.duration}</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">Sessions</span>
                        <div className="flex items-center gap-1.5 font-semibold text-[#0B1730]">
                          <Calendar className="w-3.5 h-3.5 text-[#D4A017]" />
                          <span>{verifiedEnglishCourse.sessionsPerWeek} Days / Week</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">Lead Instructor</span>
                        <div className="flex items-center gap-1.5 font-semibold text-[#0B1730]">
                          <UserCheck className="w-3.5 h-3.5 text-[#D4A017]" />
                          <span className="truncate">{verifiedEnglishCourse.instructorName}</span>
                        </div>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-2 mb-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Curriculum Highlights
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                        {verifiedEnglishCourse.highlights.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                            <span className="leading-snug">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <p className="text-sm text-slate-600">
                      Contact us to learn about available English language courses and upcoming intake schedules.
                    </p>
                  </div>
                )}

                {/* Course Card Actions */}
                <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 mt-auto">
                  {verifiedEnglishCourse && (
                    <button
                      type="button"
                      onClick={() => setSelectedCourseForModal(verifiedEnglishCourse)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#0B1730] bg-white hover:bg-slate-100 border border-slate-200 transition-colors shadow-sm"
                    >
                      <FileText className="w-4 h-4 text-[#D4A017]" />
                      <span>View Full Syllabus</span>
                    </button>
                  )}

                  <a
                    href={`https://wa.me/923361325672?text=${encodeURIComponent('Salam, I would like to inquire about English language / IELTS courses at SPNW Educational Palace Hayatabad.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-950 text-emerald-300 hover:bg-emerald-900 border border-emerald-600/30 transition-colors ml-auto"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>Inquire for English Batches</span>
                  </a>
                </div>
              </div>

              {/* Right Column: English Methodology & Authentic Media (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm">
                <div>
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-5 bg-slate-100 border border-slate-200">
                    <Image
                      src="/images/classroom.jpg"
                      alt="SPNW Interactive English Lecture Hall"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-[65%_center]"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#0B1730]/90 text-[#F4CF72] border border-[#D4A017]/40 backdrop-blur-sm">
                      Interactive Lecture Hall
                    </div>
                  </div>

                  <h4 className="font-serif text-lg font-bold text-[#0B1730] mb-2">
                    Linguistic Mastery in Hayatabad
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    Our language wing focuses on empirical fluency rather than passive grammar exercises. Students participate in active speaking drills, audio accent training, and timed essay marking.
                  </p>

                  <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                      <span>One-on-one speaking interview simulations</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                      <span>Cambridge CELTA-certified pedagogical methods</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                      <span>Individual diagnostic evaluation & error tracking</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D4A017]" />
                    <span>Phase 1, Super Market, Hayatabad</span>
                  </span>
                  <span className="text-[#13264A] font-semibold">Morning & Evening Slots</span>
                </div>
              </div>

            </div>

          </div>
        </section>
      )}

      {/* =========================================================================
          GOLD DIVIDER ACCENT (Visible when 'all' is selected)
          ========================================================================= */}
      {selectedFilter === 'all' && (
        <div className="py-6 bg-gradient-to-b from-white via-slate-100 to-[#F0F4FA] flex items-center justify-center">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D4A017]/40 to-[#D4A017]/10" />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#0B1730] text-[#F4CF72] border border-[#D4A017]/40 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
              <span className="tracking-wider uppercase text-[11px]">Separate Educational Area Below</span>
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#D4A017]/40 to-[#D4A017]/10" />
          </div>
        </div>
      )}

      {/* =========================================================================
          AREA 2 — COMPUTER INSTITUTE
          ========================================================================= */}
      {(selectedFilter === 'all' || selectedFilter === 'computer') && (
        <section
          id="computer-institute"
          className="py-16 sm:py-24 bg-[#F0F4FA] border-y border-slate-200/90 transition-opacity duration-300"
          aria-labelledby="computer-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">

            {/* Area Header */}
            <div className="max-w-3xl mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#0B1730] text-[#F4CF72] border border-[#D4A017]/40 mb-3 shadow-sm">
                <Terminal className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>Area 2 • Computer Institute</span>
              </div>

              <h2 id="computer-heading" className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B1730] leading-tight">
                Computer Courses
              </h2>

              <p className="font-serif text-xl sm:text-2xl font-semibold text-[#D4A017] mt-1 mb-3">
                “Develop Your Computer Skills.”
              </p>

              <p className="text-base text-slate-600 leading-relaxed">
                Practical, lab-based computing education designed to build real programming capabilities, algorithmic computational thinking, and software problem-solving skills for modern academic and career success.
              </p>
            </div>

            {/* Computer Courses Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

              {/* Left Column: Verified Computer Course Card (7 cols) */}
              <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-3xl p-7 sm:p-9 border-2 border-[#0B1730]/15 shadow-navy-card hover:border-[#D4A017]/60 transition-all duration-300">
                {verifiedComputerCourse ? (
                  <div>
                    {/* Top Metadata */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#0B1730] text-[#F4CF72] border border-[#D4A017]/30">
                        <Laptop className="w-3.5 h-3.5 text-[#D4A017]" />
                        <span>Computer Science</span>
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        Code: {verifiedComputerCourse.code}
                      </span>
                    </div>

                    {/* Course Title */}
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1730] leading-snug mb-2">
                      {verifiedComputerCourse.title}
                    </h3>

                    {/* Tagline */}
                    <p className="text-sm font-medium text-[#13264A] mb-4">
                      {verifiedComputerCourse.tagline}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {verifiedComputerCourse.description}
                    </p>

                    {/* Schedule Metrics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F8FAFD] border border-slate-200 text-xs text-slate-700 mb-6 shadow-sm">
                      <div>
                        <span className="text-slate-400 block mb-0.5">Duration</span>
                        <div className="flex items-center gap-1.5 font-semibold text-[#0B1730]">
                          <Clock className="w-3.5 h-3.5 text-[#D4A017]" />
                          <span>{verifiedComputerCourse.duration}</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">Frequency</span>
                        <div className="flex items-center gap-1.5 font-semibold text-[#0B1730]">
                          <Calendar className="w-3.5 h-3.5 text-[#D4A017]" />
                          <span>{verifiedComputerCourse.sessionsPerWeek} Days / Week</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">Lead Mentor</span>
                        <div className="flex items-center gap-1.5 font-semibold text-[#0B1730]">
                          <UserCheck className="w-3.5 h-3.5 text-[#D4A017]" />
                          <span className="truncate">{verifiedComputerCourse.instructorName}</span>
                        </div>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-2 mb-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Practical Lab Highlights
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                        {verifiedComputerCourse.highlights.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                            <span className="leading-snug">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <p className="text-sm text-slate-600">
                      Contact us to learn about available computer courses and upcoming batch timings.
                    </p>
                  </div>
                )}

                {/* Course Card Actions */}
                <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 mt-auto">
                  {verifiedComputerCourse && (
                    <button
                      type="button"
                      onClick={() => setSelectedCourseForModal(verifiedComputerCourse)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#0B1730] bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors shadow-sm"
                    >
                      <FileText className="w-4 h-4 text-[#D4A017]" />
                      <span>View Full Syllabus</span>
                    </button>
                  )}

                  <a
                    href={`https://wa.me/923361325672?text=${encodeURIComponent('Salam, I would like to inquire about computer science / Python courses at SPNW Educational Palace Hayatabad.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-950 text-emerald-300 hover:bg-emerald-900 border border-emerald-600/30 transition-colors ml-auto"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>Inquire for Computer Batches</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Computer Lab Environment & Real Media (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm">
                <div>
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-5 bg-slate-100 border border-slate-200">
                    <Image
                      src="/images/library.jpg"
                      alt="SPNW Computing & Reference Study Environment"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#0B1730]/90 text-[#F4CF72] border border-[#D4A017]/40 backdrop-blur-sm">
                      Workstation Environment
                    </div>
                  </div>

                  <h4 className="font-serif text-lg font-bold text-[#0B1730] mb-2">
                    100% Hands-on Computing Lab
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    Students work on individual dedicated workstations, learning not just syntax but how to construct automation scripts, understand data structures, and solve problems collaboratively.
                  </p>

                  <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                      <span>Dedicated individual computer terminals for each student</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                      <span>Real Python coding from week 3 with tangible output</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                      <span>Capstone project portfolio and verified completion</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D4A017]" />
                    <span>Hayatabad Computer Lab</span>
                  </span>
                  <span className="text-[#13264A] font-semibold">Weekend & Evening Batches</span>
                </div>
              </div>

            </div>

          </div>
        </section>
      )}

      {/* =========================================================================
          OPTIONAL SECONDARY AREA: ACADEMIC BOARD & ENTRY TEST PROGRAMS
          (Visible when 'all' is selected to display full catalog breadth)
          ========================================================================= */}
      {selectedFilter === 'all' && (
        <section className="py-16 bg-white border-t border-slate-200/80" aria-labelledby="academic-coaching-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D4A017] block mb-1">
                  Academic Board & University Preparation
                </span>
                <h3 id="academic-coaching-heading" className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1730]">
                  F.Sc, MDCAT & ECAT Coaching Tracks
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                  In addition to language and computing, SPNW Educational Palace provides verified academic coaching for BISE Peshawar and premier entrance exams.
                </p>
              </div>

              <Link
                href="/contact#inquiry"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-[#0B1730] bg-[#F5F7FB] border border-slate-200 hover:border-[#D4A017] transition-all shrink-0 self-start md:self-auto"
              >
                <span>Inquire for Board Coaching</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D4A017]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {academicCourses.slice(0, 3).map((course) => (
                <div
                  key={course.id}
                  className="p-6 rounded-2xl bg-[#F8FAFD] border border-slate-200 hover:border-[#D4A017]/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white text-[#13264A] border border-slate-200">
                        {course.category}
                      </span>
                      <span className="font-mono text-xs text-slate-400">{course.code}</span>
                    </div>

                    <h4 className="font-serif text-base font-bold text-[#0B1730] mb-2 leading-snug">
                      {course.title}
                    </h4>

                    <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                      {course.tagline}
                    </p>

                    <div className="text-xs text-slate-500 space-y-1 mb-4">
                      <div>Duration: <span className="text-[#0B1730] font-medium">{course.duration}</span></div>
                      <div>Faculty: <span className="text-[#0B1730] font-medium">{course.instructorName}</span></div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCourseForModal(course)}
                    className="w-full text-center py-2 rounded-xl text-xs font-semibold text-[#13264A] bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
                  >
                    View Syllabus Details
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          SYLLABUS MODAL (Shared for any selected course)
          ========================================================================= */}
      {selectedCourseForModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1730]/80 backdrop-blur-sm animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">

            {/* Modal Header */}
            <div className="bg-[#0B1730] text-white p-6 sm:p-7 border-b border-[#1E335C]">
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-[#13264A] text-[#F4CF72] border border-[#D4A017]/40">
                  {selectedCourseForModal.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCourseForModal(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-[#13264A] transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3 id="modal-title" className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                {selectedCourseForModal.title}
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Course Code: <span className="font-mono text-[#F4CF72]">{selectedCourseForModal.code}</span>
              </p>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-6 sm:p-7 overflow-y-auto space-y-6 text-sm text-slate-700">

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Program Overview
                </h4>
                <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
                  {selectedCourseForModal.description}
                </p>
              </div>

              {/* Schedule Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#F8FAFD] border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-400 block mb-0.5">Program Duration</span>
                  <span className="font-semibold text-[#0B1730]">{selectedCourseForModal.duration}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Class Timings</span>
                  <span className="font-semibold text-[#0B1730]">{selectedCourseForModal.timing}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Lead Instructor</span>
                  <span className="font-semibold text-[#0B1730]">{selectedCourseForModal.instructorName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Target Audience</span>
                  <span className="font-semibold text-[#0B1730]">{selectedCourseForModal.targetAudience}</span>
                </div>
              </div>

              {/* Curriculum Modules */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Curriculum Modules
                </h4>
                <div className="space-y-2">
                  {selectedCourseForModal.curriculum.map((module, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-800">
                      <span className="w-5 h-5 rounded-full bg-[#0B1730] text-[#F4CF72] flex items-center justify-center font-mono text-[10px] shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{module}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Highlights */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Verified Learning Highlights
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {selectedCourseForModal.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-slate-500 text-center sm:text-left">
                Campus: House #747, Street 33, D-4, Phase 1, Super Market, Hayatabad, Peshawar
              </span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedCourseForModal(null)}
                  className="w-1/2 sm:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={`https://wa.me/923361325672?text=${encodeURIComponent(`Salam, I would like to inquire about admission for ${selectedCourseForModal.title} at SPNW Educational Palace.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#D4A017] to-[#F4CF72] text-[#0B1730] shadow-sm hover:brightness-110 transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
