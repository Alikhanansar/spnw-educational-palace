'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Course } from '@/types';
import {
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Home,
  MessageCircle,
} from 'lucide-react';
import EnrollmentModal from '@/components/EnrollmentModal';
import { academyData } from '@/data/academy';

interface CourseDetailsProps {
  course: Course;
}

export default function CourseDetails({ course }: CourseDetailsProps) {
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col w-full bg-[#F5F8FC]">
        {/* Header Breadcrumb & Hero */}
        <section className="bg-[#061D35] text-white py-12 border-b border-[#082746] relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-300">
              <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#F5B83D] transition-colors">
                <Home className="w-3.5 h-3.5 text-[#F5B83D]" />
                <span>Home</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <Link href="/courses" className="hover:text-[#F5B83D] transition-colors">
                Courses
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-[#FFC957] font-medium truncate max-w-xs">{course.title}</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#082746] text-[#F5B83D] border border-[#F5B83D]/30 mb-4">
                <span>{course.category}</span>
                {course.code && <span>• {course.code}</span>}
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
                {course.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
                {course.tagline || course.description}
              </p>
            </div>
          </div>
        </section>

        {/* Content Body Grid */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left / Main Details (8 cols) */}
              <div className="lg:col-span-8 space-y-8">
                {/* Course Overview */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
                  <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#061D35]">
                    Program Overview
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                {/* Key Highlights */}
                {course.highlights && course.highlights.length > 0 && (
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
                    <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#061D35]">
                      Key Highlights & Outcomes
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      {course.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#F5B83D] shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-700 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Curriculum / Modules */}
                {course.curriculum && course.curriculum.length > 0 && (
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
                    <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#061D35]">
                      Syllabus & Core Modules
                    </h2>
                    <ol className="space-y-3 pt-2">
                      {course.curriculum.map((topic, idx) => (
                        <li key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F5F8FC] border border-slate-200/60 text-sm text-slate-800">
                          <span className="w-6 h-6 rounded-full bg-[#061D35] text-white text-xs font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>

              {/* Right Sidebar: Key Facts & Enrollment (4 cols) */}
              <div className="lg:col-span-4 space-y-6 sticky top-24">
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-navy-card space-y-6">
                  <h3 className="font-heading font-bold text-lg text-[#061D35] border-b border-slate-100 pb-3">
                    Course Information
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm">
                    {course.duration && (
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <span className="text-slate-500">Duration:</span>
                        <span className="font-semibold text-[#061D35]">{course.duration}</span>
                      </div>
                    )}
                    {course.timing && (
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <span className="text-slate-500">Shift Schedule:</span>
                        <span className="font-semibold text-[#061D35]">{course.timing}</span>
                      </div>
                    )}
                    {course.instructorName && (
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <span className="text-slate-500">Faculty Lead:</span>
                        <span className="font-semibold text-[#061D35]">{course.instructorName}</span>
                      </div>
                    )}
                    {course.sessionsPerWeek && (
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <span className="text-slate-500">Weekly Classes:</span>
                        <span className="font-semibold text-[#061D35]">{course.sessionsPerWeek} Days/Week</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsEnrollModalOpen(true)}
                    className="w-full py-3.5 px-4 rounded-xl font-bold text-center bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] shadow-lg shadow-[#F5B83D]/25 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Apply for This Course</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={academyData.contact.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl text-xs font-semibold text-center text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>Inquire via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <EnrollmentModal
        isOpen={isEnrollModalOpen}
        defaultCourse={course.title}
        onClose={() => setIsEnrollModalOpen(false)}
      />
    </>
  );
}
