'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, CheckCircle2, ShieldCheck } from 'lucide-react';
import EnrollmentModal from '@/components/EnrollmentModal';
import {
  CourseItem,
  englishProgrammesData,
  internationalExamsData,
} from '@/data/spnwOfficialCoursesData';
import {
  CategoryHero,
  CourseDetailModal,
  ExamCardItem,
  ResilientCourseImage,
  SimpleCourseGrid,
} from '@/components/courses/CourseCatalogShared';

export default function EnglishCoursesPageMain() {
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<CourseItem | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [enrollCourseTitle, setEnrollCourseTitle] = useState('English Language Institute (General)');
  const [expandedCourseIds, setExpandedCourseIds] = useState<Record<string, boolean>>({});
  const [expandedExamIds, setExpandedExamIds] = useState<Record<string, boolean>>({});

  const toggleCourseExpand = (id: string) =>
    setExpandedCourseIds((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleExamDetails = (examId: string) =>
    setExpandedExamIds((prev) => ({ ...prev, [examId]: !prev[examId] }));

  const handleOpenDetailModal = (course: CourseItem) => {
    setSelectedCourseForModal(course);
    setIsDetailModalOpen(true);
  };

  const handleEnrollClick = (courseName: string) => {
    setEnrollCourseTitle(courseName);
    setIsEnrollModalOpen(true);
  };

  return (
    <div className="flex flex-col w-full bg-[#F8FAFC] text-[#0B1B3D] selection:bg-[#F5C542] selection:text-[#0B1B3D]">
      <CategoryHero
        activeRoute="/courses/english"
        breadcrumbLabel="English Language"
        eyebrow="ENGLISH LANGUAGE INSTITUTE"
        title="English Language &"
        highlight="Exam Preparation"
        description="Structured English language programmes from beginner foundation to C2 proficiency, plus targeted preparation for IELTS, PTE, Duolingo, TOEFL, and international examinations."
        heroImage="/images/about/about image.jpeg"
        heroImageAlt="SPNW English Language Institute programmes and examination preparation"
        heroBgPosition="center 54%"
        heroVariant="english"
      />

      {/* ENGLISH LANGUAGE PROGRAMMES */}
      <section id="section-english-language" className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-[#E5E7EB] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-12 sm:mb-14">
            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-[#E5E7EB] bg-white shadow-lg">
                <ResilientCourseImage
                  src="/images/courses/english couses imag/course_perspective_one.jpeg"
                  fallbackSrc="/images/courses/compter images/ielts.webp"
                  alt="English language learning books at SPNW Educational Palace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3D]/25 via-transparent to-transparent" />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8F5E06] mb-3">
                <span className="w-8 h-px bg-[#F5C542]" />
                <span>English Language Education</span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.4rem] font-bold tracking-tight text-[#0B1B3D] leading-[1.2]">
                English Language <span className="text-[#8F5E06]">Programmes</span>
              </h2>
              <div className="mt-4 space-y-3">
                {englishProgrammesData.mainIntroduction.map((paragraph) => (
                  <p key={paragraph} className="text-[15px] sm:text-base text-[#64748B] leading-[1.7]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-6 bg-white rounded-3xl border border-[#E5E7EB] shadow-sm p-5 sm:p-6">
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#0B1B3D] mb-4 leading-snug">
                  Programme Levels
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#F8FAFC] border border-[#E5E7EB] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8F5E06] mb-2">Beginner</p>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#F5C542] mt-0.5 shrink-0" /><span>SPNW Series Blue Beginner</span></li>
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#F5C542] mt-0.5 shrink-0" /><span>SPNW Series A1</span></li>
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#F5C542] mt-0.5 shrink-0" /><span>SPNW Series A2</span></li>
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-[#F8FAFC] border border-[#E5E7EB] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8F5E06] mb-2">Intermediate</p>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#F5C542] mt-0.5 shrink-0" /><span>SPNW Series B1</span></li>
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#F5C542] mt-0.5 shrink-0" /><span>SPNW Series B2</span></li>
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-[#F8FAFC] border border-[#E5E7EB] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8F5E06] mb-2">Advanced</p>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#F5C542] mt-0.5 shrink-0" /><span>SPNW Series C1</span></li>
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#F5C542] mt-0.5 shrink-0" /><span>SPNW Series C2</span></li>
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-[#F8FAFC] border border-[#E5E7EB] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8F5E06] mb-2">Upper Advanced</p>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#F5C542] mt-0.5 shrink-0" /><span>Special Conversation</span></li>
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#F5C542] mt-0.5 shrink-0" /><span>Special Grammar</span></li>
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#F5C542] mt-0.5 shrink-0" /><span>Special Pronunciation</span></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-12 sm:space-y-14">
            {englishProgrammesData.categories.map((category) => (
              <div key={category.id} className="scroll-mt-24">
                <div className="mb-6 border-b border-[#E5E7EB] pb-4">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider bg-[#0B1B3D] text-[#F5C542] px-3 py-1 rounded-full">
                      {category.badge}
                    </span>
                  </div>
                  <h3 className="font-sans text-2xl sm:text-[1.75rem] font-bold leading-snug text-[#0B1B3D]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-[15px] sm:text-base text-[#64748B] leading-[1.7] max-w-4xl">
                    {category.introduction}
                  </p>
                </div>
                <SimpleCourseGrid
                  courses={category.courses}
                  expandedCourseIds={expandedCourseIds}
                  onToggleExpand={toggleCourseExpand}
                  onOpenModal={handleOpenDetailModal}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNATIONAL ENGLISH EXAMINATION PREPARATION */}
      <section id="section-examination-preparation" className="py-16 sm:py-20 bg-white border-b border-[#E5E7EB] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8F5E06] mb-3">
                <span className="w-8 h-px bg-[#F5C542]" />
                <span>International English Examination Preparation</span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.4rem] font-bold tracking-tight text-[#0B1B3D] leading-[1.2]">
                Prepare for Globally <span className="text-[#8F5E06]">Recognized Exams</span>
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#64748B] leading-[1.7]">
                {internationalExamsData.introduction}
              </p>
              <div className="mt-6 bg-[#F8FAFC] border border-[#E5E7EB] rounded-3xl p-5 sm:p-6">
                <h3 className="font-sans text-xl font-bold leading-snug text-[#0B1B3D] mb-2">
                  {internationalExamsData.preparationApproach.title}
                </h3>
                <p className="text-sm text-[#64748B] mb-4">{internationalExamsData.preparationApproach.subtitle}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {internationalExamsData.preparationApproach.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#F5C542] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-slate-700 leading-relaxed">{internationalExamsData.preparationApproach.goal}</p>
                <div className="mt-4 rounded-2xl border border-[#E5E7EB] bg-white p-4 text-xs sm:text-sm text-slate-600 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#8F5E06] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0B1B3D]">Institutional Notice:</strong> {internationalExamsData.preparationApproach.disclaimer}
                  </span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-lg bg-white">
                <ResilientCourseImage
                  src="/images/courses/compter images/ielts.webp"
                  fallbackSrc="/images/courses/compter images/Courses3.jpeg"
                  alt="International English examination preparation at SPNW Educational Palace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {internationalExamsData.exams.map((exam) => (
              <ExamCardItem
                key={exam.id}
                exam={exam}
                isExpanded={!!expandedExamIds[exam.id]}
                onToggleExpand={() => toggleExamDetails(exam.id)}
                onInquire={() => handleEnrollClick(exam.name)}
              />
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-[#0B1B3D] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-sans text-xl sm:text-2xl font-bold">Ready to Join English Language Classes?</h3>
              <p className="text-sm text-slate-300 mt-1">Contact SPNW Educational Palace for placement guidance and class schedules.</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5C542] hover:bg-[#FFD35C] text-[#0B1B3D] font-bold text-sm transition-colors shrink-0"
            >
              <span>Enroll Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CourseDetailModal
        course={selectedCourseForModal}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        onEnroll={handleEnrollClick}
      />

      <EnrollmentModal
        isOpen={isEnrollModalOpen}
        onClose={() => setIsEnrollModalOpen(false)}
        defaultCourse={enrollCourseTitle}
      />
    </div>
  );
}
