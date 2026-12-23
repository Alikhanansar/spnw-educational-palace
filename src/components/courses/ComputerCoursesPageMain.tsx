'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, CheckCircle2 } from 'lucide-react';
import EnrollmentModal from '@/components/EnrollmentModal';
import {
  CourseItem,
  computerEducationData,
  digitalSkillsData,
  graphicDesigningData,
  webDevelopmentData,
} from '@/data/spnwOfficialCoursesData';
import {
  CategoryBlock,
  CategoryHero,
  CourseDetailModal,
  ResilientCourseImage,
  SimpleCourseGrid,
} from '@/components/courses/CourseCatalogShared';

export default function ComputerCoursesPageMain() {
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<CourseItem | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [enrollCourseTitle, setEnrollCourseTitle] = useState('Computer Institute (General)');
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
        activeRoute="/courses/computer"
        breadcrumbLabel="Computer"
        eyebrow="COMPUTER & INFORMATION TECHNOLOGY"
        title="Computer, Design &"
        highlight="Programming Courses"
        description="Hands-on training in basic computer operations, Microsoft Office, accredited IT diplomas, graphic designing, web development, programming, and digital freelancing skills."
        heroImage="/images/gallery/30.webp"
        heroImageAlt="Two SPNW Educational Palace faculty members presenting a gold trophy to a medal-winning female student in front of the institute banner"
        heroBgPosition="center 12%"
        heroVariant="computer"
      />

      {/* COMPUTER AND INFORMATION TECHNOLOGY */}
      <section id="section-computer-it" className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-[#E5E7EB] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-12 sm:mb-14">
            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-lg bg-white">
                <ResilientCourseImage
                  src="/images/courses/compter images/Computer course.jpeg"
                  fallbackSrc="/images/courses/compter images/dit.webp"
                  alt="Computer and information technology learning at SPNW Educational Palace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8F5E06] mb-3">
                <span className="w-8 h-px bg-[#F5C542]" />
                <span>{computerEducationData.badge}</span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.4rem] font-bold tracking-tight text-[#0B1B3D] leading-[1.2]">
                Computer and <span className="text-[#8F5E06]">Information Technology</span>
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#64748B] leading-[1.7]">
                {computerEducationData.introduction}
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Basic Computer Courses',
                  'Microsoft Office Courses',
                  'IT Diploma Programmes',
                  'Graphic Designing and Multimedia',
                  'Web Development and Programming',
                  'Digital Skills and Freelancing',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-xl bg-white border border-[#E5E7EB] px-4 py-3 text-sm text-slate-700 shadow-sm">
                    <Check className="w-4 h-4 text-[#F5C542] shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-14">
            <CategoryBlock
              title="Basic Computer Courses"
              description={computerEducationData.basicComputer.courses.length ? 'Essential foundations for everyday computer use and digital confidence.' : undefined}
              courses={computerEducationData.basicComputer.courses}
              expandedCourseIds={expandedCourseIds}
              onToggleExpand={toggleCourseExpand}
              onOpenModal={handleOpenDetailModal}
            />

            <CategoryBlock
              title="Microsoft Office Courses"
              description={computerEducationData.msOffice.introduction}
              courses={computerEducationData.msOffice.courses}
              expandedCourseIds={expandedCourseIds}
              onToggleExpand={toggleCourseExpand}
              onOpenModal={handleOpenDetailModal}
            />

            <CategoryBlock
              title="IT Diploma Programmes"
              description={computerEducationData.itDiplomas.introduction}
              courses={computerEducationData.itDiplomas.courses}
              expandedCourseIds={expandedCourseIds}
              onToggleExpand={toggleCourseExpand}
              onOpenModal={handleOpenDetailModal}
            />

            <div className="bg-white border border-[#E5E7EB] rounded-3xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-sans text-xl sm:text-2xl font-bold leading-snug text-[#0B1B3D] mb-2">
                {computerEducationData.whyChoose.title}
              </h3>
              <p className="text-[15px] sm:text-base text-[#64748B] leading-relaxed mb-5">
                {computerEducationData.whyChoose.introduction}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {computerEducationData.whyChoose.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#F5C542] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm sm:text-base text-slate-700 leading-relaxed">
                {computerEducationData.whyChoose.goal}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GRAPHIC DESIGNING AND MULTIMEDIA */}
      <section id="section-graphic-designing" className="py-16 sm:py-20 bg-white border-b border-[#E5E7EB] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-12 sm:mb-14">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8F5E06] mb-3">
                <span className="w-8 h-px bg-[#F5C542]" />
                <span>{graphicDesigningData.badge}</span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.4rem] font-bold tracking-tight text-[#0B1B3D] leading-[1.2]">
                Graphic Designing and <span className="text-[#8F5E06]">Multimedia</span>
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#64748B] leading-[1.7]">
                {graphicDesigningData.introduction}
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-lg bg-white">
                <ResilientCourseImage
                  src={graphicDesigningData.image}
                  fallbackSrc="/images/courses/compter images/adobe-photoshop.webp"
                  alt="Graphic designing and multimedia training at SPNW Educational Palace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          <SimpleCourseGrid
            courses={graphicDesigningData.courses}
            expandedCourseIds={expandedCourseIds}
            onToggleExpand={toggleCourseExpand}
            onOpenModal={handleOpenDetailModal}
          />
        </div>
      </section>

      {/* WEB DEVELOPMENT AND PROGRAMMING */}
      <section id="section-web-development" className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-[#E5E7EB] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CategoryBlock
            title="Web Development and Programming"
            description={webDevelopmentData.introduction}
            courses={webDevelopmentData.courses}
            expandedCourseIds={expandedCourseIds}
            onToggleExpand={toggleCourseExpand}
            onOpenModal={handleOpenDetailModal}
          />
        </div>
      </section>

      {/* DIGITAL SKILLS AND FREELANCING */}
      <section id="section-digital-skills" className="py-16 sm:py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-12 sm:mb-14">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-lg bg-white">
                <ResilientCourseImage
                  src={digitalSkillsData.image}
                  fallbackSrc="/images/courses/digital-marketing.webp"
                  alt="Digital workspace with campaign analytics, planning materials, and computer equipment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8F5E06] mb-3">
                <span className="w-8 h-px bg-[#F5C542]" />
                <span>{digitalSkillsData.badge}</span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.4rem] font-bold tracking-tight text-[#0B1B3D] leading-[1.2]">
                Digital Skills and <span className="text-[#8F5E06]">Freelancing</span>
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#64748B] leading-[1.7]">
                {digitalSkillsData.introduction}
              </p>
            </div>
          </div>

          <SimpleCourseGrid
            courses={digitalSkillsData.courses}
            expandedCourseIds={expandedCourseIds}
            onToggleExpand={toggleCourseExpand}
            onOpenModal={handleOpenDetailModal}
          />

          <div className="mt-14 rounded-2xl bg-[#0B1B3D] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-sans text-xl sm:text-2xl font-bold">Start Building Your Digital &amp; Tech Skills</h3>
              <p className="text-sm text-slate-300 mt-1">Visit or contact our Hayatabad campus to join an upcoming computer batch.</p>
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
