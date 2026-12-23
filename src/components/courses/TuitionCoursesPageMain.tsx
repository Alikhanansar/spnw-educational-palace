'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, GraduationCap } from 'lucide-react';
import EnrollmentModal from '@/components/EnrollmentModal';
import {
  CourseItem,
  calligraphySectionData,
  tuitionSectionData,
} from '@/data/spnwOfficialCoursesData';
import {
  CategoryHero,
  CourseDetailModal,
  ResilientCourseImage,
  SimpleCourseGrid,
} from '@/components/courses/CourseCatalogShared';

export default function TuitionCoursesPageMain() {
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<CourseItem | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [enrollCourseTitle, setEnrollCourseTitle] = useState('Tuition Classes');
  const [expandedCourseIds, setExpandedCourseIds] = useState<Record<string, boolean>>({});

  const toggleCourseExpand = (id: string) =>
    setExpandedCourseIds((prev) => ({ ...prev, [id]: !prev[id] }));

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
        activeRoute="/courses/tuition"
        breadcrumbLabel="Tuition Classes"
        eyebrow="ACADEMIC FOUNDATION & SCHOOL COACHING"
        title="Tuition Classes &"
        highlight="Academic Support"
        description="Personalized concept-based tuition coaching for school subjects, exam preparation, homework guidance, and structured English & Urdu handwriting and calligraphy training."
        heroImage="/images/about/courses page image.jpeg"
        heroImageAlt="SPNW Educational Palace students and instructors celebrating academic achievement"
        heroBgPosition="center 28%"
      />

      {/* TUITION CLASSES */}
      <section id="section-tuition-classes" className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-[#E5E7EB] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10 sm:mb-12">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-lg bg-white">
                <ResilientCourseImage
                  src={tuitionSectionData.image}
                  fallbackSrc="/images/courses/compter images/hero_classroom_student.jpg"
                  alt="Teacher guiding school students during a classroom lesson at SPNW Educational Palace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[center_25%]"
                />
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8F5E06] mb-3">
                <span className="w-8 h-px bg-[#F5C542]" />
                <span>{tuitionSectionData.badge}</span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.4rem] font-bold tracking-tight text-[#0B1B3D] leading-[1.2]">
                Tuition <span className="text-[#8F5E06]">Classes</span>
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#64748B] leading-[1.7]">
                {tuitionSectionData.introduction}
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <h3 className="font-sans text-2xl sm:text-[1.75rem] font-bold leading-snug text-[#0B1B3D] mb-3">
                  Academic Support &amp; Scholastic Coaching
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                  {tuitionSectionData.notice}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tuitionSectionData.highlights.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E5E7EB] p-4">
                      <CheckCircle2 className="w-5 h-5 text-[#F5C542] shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700 leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-4">
                <div className="rounded-3xl bg-[#0B1B3D] text-white p-6 sm:p-7 border border-[#162C5C] shadow-lg">
                  <div className="w-12 h-12 rounded-2xl bg-[#13295A] border border-[#F5C542]/40 text-[#F5C542] flex items-center justify-center mb-4">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h4 className="font-sans text-xl font-bold mb-2">Inquire for Tuition Classes</h4>
                  <p className="text-sm text-slate-300 leading-relaxed mb-5">
                    Contact SPNW Educational Palace for guidance on tuition support, subjects, and available class schedules.
                  </p>
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#F5C542] hover:bg-[#FFD35C] text-[#0B1B3D] font-bold text-sm transition-all"
                  >
                    <span>Enroll Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALLIGRAPHY AND HANDWRITING */}
      <section id="section-calligraphy-handwriting" className="py-16 sm:py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-12 sm:mb-14">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8F5E06] mb-3">
                <span className="w-8 h-px bg-[#F5C542]" />
                <span>{calligraphySectionData.badge}</span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.4rem] font-bold tracking-tight text-[#0B1B3D] leading-[1.2]">
                Calligraphy and <span className="text-[#8F5E06]">Handwriting</span>
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#64748B] leading-[1.7]">
                {calligraphySectionData.introduction}
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-lg bg-white">
                <ResilientCourseImage
                  src={calligraphySectionData.image}
                  fallbackSrc="/images/courses/compter images/calligraphy_manuscript.jpg"
                  alt="Calligraphy and handwriting classes at SPNW Educational Palace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          <SimpleCourseGrid
            courses={calligraphySectionData.courses}
            expandedCourseIds={expandedCourseIds}
            onToggleExpand={toggleCourseExpand}
            onOpenModal={handleOpenDetailModal}
          />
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
