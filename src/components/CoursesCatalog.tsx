'use client';

import React, { useState, useMemo } from 'react';
import { Course } from '@/types';
import {
  Clock,
  Calendar,
  CheckCircle2,
  UserCheck,
  ArrowRight,
  Sparkles,
  BookOpen,
  Laptop,
  GraduationCap,
  Search,
  MessageCircle,
  X,
  FileText
} from 'lucide-react';

interface CoursesCatalogProps {
  courses: Course[];
}

type CategoryFilter = 'all' | 'english' | 'computer' | 'academic';

export default function CoursesCatalog({ courses }: CoursesCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<Course | null>(null);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      // Category match
      let matchesCategory = true;
      if (activeCategory === 'english') {
        matchesCategory = course.category === 'Language & Skills';
      } else if (activeCategory === 'computer') {
        matchesCategory = course.category === 'Computer Science';
      } else if (activeCategory === 'academic') {
        matchesCategory = ['Entry Test', 'Intermediate (F.Sc)', 'Matriculation'].includes(course.category);
      }

      // Search match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = query === '' ||
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        course.instructorName.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [courses, activeCategory, searchQuery]);

  const categories: { id: CategoryFilter; label: string; count: number; icon: React.ElementType }[] = [
    {
      id: 'all',
      label: 'All Courses',
      count: courses.length,
      icon: Sparkles
    },
    {
      id: 'english',
      label: 'English Language',
      count: courses.filter(c => c.category === 'Language & Skills').length,
      icon: BookOpen
    },
    {
      id: 'computer',
      label: 'Computer Courses',
      count: courses.filter(c => c.category === 'Computer Science').length,
      icon: Laptop
    },
    {
      id: 'academic',
      label: 'Board & Entry Tests',
      count: courses.filter(c => ['Entry Test', 'Intermediate (F.Sc)', 'Matriculation'].includes(c.category)).length,
      icon: GraduationCap
    },
  ];

  return (
    <div id="courses-catalog" className="w-full">
      {/* Category Navigation Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200">

        {/* Category Tabs */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Course Category Filters"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] cursor-pointer ${isActive
                    ? 'bg-[#0B1730] text-[#F4CF72] shadow-md border border-[#D4A017]/40 ring-1 ring-[#D4A017]/30'
                    : 'bg-white text-slate-700 hover:bg-slate-100 hover:text-[#0B1730] border border-slate-200'
                  }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#D4A017]' : 'text-slate-500'}`} />
                <span>{cat.label}</span>
                <span className={`text-[11px] px-1.5 py-0.5 rounded-full font-mono ${isActive ? 'bg-[#13264A] text-[#F4CF72]' : 'bg-slate-100 text-slate-500'
                  }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by topic or instructor..."
            className="w-full pl-9 pr-8 py-2.5 rounded-xl text-xs sm:text-sm bg-white border border-slate-200 text-[#0B1730] placeholder:text-slate-400 focus:outline-none focus:border-[#D4A017] focus:ring-1 focus:ring-[#D4A017] transition-all"
            aria-label="Search courses"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

      </div>

      {/* Active Filter Status & Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 mb-6 px-1">
        <span>
          Showing <strong className="text-[#0B1730]">{filteredCourses.length}</strong> {filteredCourses.length === 1 ? 'course' : 'courses'}
          {activeCategory !== 'all' && (
            <span> in <span className="text-[#13264A] font-semibold">{categories.find(c => c.id === activeCategory)?.label}</span></span>
          )}
        </span>
        {(searchQuery || activeCategory !== 'all') && (
          <button
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
            }}
            className="text-xs text-[#13264A] hover:text-[#D4A017] font-semibold underline underline-offset-2"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Course Cards Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCourses.map((course) => {
            const isEnglish = course.category === 'Language & Skills';
            const isComputer = course.category === 'Computer Science';
            const isSpecialty = isEnglish || isComputer;

            return (
              <div
                key={course.id}
                id={course.id}
                className={`group relative flex flex-col justify-between h-full bg-white rounded-2xl border transition-all duration-300 p-6 sm:p-7 shadow-navy-card hover:shadow-navy-elevated ${isSpecialty
                    ? 'border-[#D4A017]/40 hover:border-[#D4A017]'
                    : 'border-slate-200/80 hover:border-[#D4A017]/50'
                  }`}
              >
                {/* Special Institute Focus Badge */}
                {course.featured && (
                  <div className="absolute -top-3 right-6 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-[#D4A017] to-[#F4CF72] text-[#0B1730] shadow-sm">
                    <Sparkles className="w-3 h-3 text-[#0B1730]" />
                    <span>Featured Track</span>
                  </div>
                )}

                <div>
                  {/* Category & Course Code */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${isEnglish
                        ? 'bg-[#13264A] text-[#F4CF72] border border-[#D4A017]/30'
                        : isComputer
                          ? 'bg-[#0B1730] text-[#F4CF72] border border-[#D4A017]/40'
                          : 'bg-slate-100 text-[#13264A] border border-slate-200'
                      }`}>
                      {isEnglish && <BookOpen className="w-3 h-3 text-[#D4A017]" />}
                      {isComputer && <Laptop className="w-3 h-3 text-[#D4A017]" />}
                      <span>{course.category}</span>
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-500">
                      {course.code}
                    </span>
                  </div>

                  {/* Course Title */}
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1730] group-hover:text-[#13264A] transition-colors leading-snug mb-2">
                    {course.title}
                  </h3>

                  {/* Tagline */}
                  <p className="text-sm text-slate-600 line-clamp-2 mb-5 leading-relaxed">
                    {course.tagline}
                  </p>

                  {/* Key Metrics Grid */}
                  <div className="grid grid-cols-2 gap-2.5 p-3 rounded-xl bg-[#F5F7FB] border border-slate-200/60 mb-5 text-xs text-slate-700">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#D4A017] shrink-0" />
                      <span className="truncate">{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#D4A017] shrink-0" />
                      <span>{course.sessionsPerWeek} Days / Week</span>
                    </div>
                  </div>

                  {/* Highlights List */}
                  <div className="space-y-2 mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Curriculum Highlights
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {course.highlights.slice(0, 3).map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                          <span className="leading-snug">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer: Instructor & Actions */}
                <div className="pt-4 border-t border-slate-100 mt-auto flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <UserCheck className="w-4 h-4 text-[#13264A] shrink-0" />
                    <span className="truncate font-medium text-slate-800">
                      {course.instructorName}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {/* View Details / Modal Button */}
                    <button
                      type="button"
                      onClick={() => setSelectedCourseForModal(course)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#0B1730] bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#D4A017]" />
                      <span>Syllabus</span>
                    </button>

                    {/* Direct Inquiry Action */}
                    <a
                      href={`https://wa.me/923361325672?text=${encodeURIComponent(`Salam, I would like to inquire about the ${course.title} at SPNW Educational Palace Hayatabad.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold bg-emerald-950/80 text-emerald-300 hover:bg-emerald-900 border border-emerald-600/30 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Inquire</span>
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="py-16 px-6 text-center bg-white rounded-3xl border border-slate-200 shadow-sm max-w-xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400 mb-4">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-lg font-bold text-[#0B1730] mb-2">
            No Verified Courses Found
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mb-6">
            We couldn&apos;t find any courses matching your criteria. Try resetting your search or view all our available programs.
          </p>
          <button
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#0B1730] text-white hover:bg-[#13264A] transition-colors"
          >
            <span>View All Courses</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D4A017]" />
          </button>
        </div>
      )}

      {/* =====================================================================
          DETAILED COURSE SYLLABUS MODAL
          ===================================================================== */}
      {selectedCourseForModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1730]/80 backdrop-blur-sm animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-course-title"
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
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-[#13264A] transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2 id="modal-course-title" className="font-sans text-2xl sm:text-3xl font-bold text-white leading-tight">
                {selectedCourseForModal.title}
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Course Code: <span className="font-mono text-[#F4CF72]">{selectedCourseForModal.code}</span>
              </p>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-6 sm:p-7 overflow-y-auto space-y-6 text-sm text-slate-700">

              {/* Overview */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Program Overview
                </h4>
                <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
                  {selectedCourseForModal.description}
                </p>
              </div>

              {/* Schedule & Duration Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#F5F7FB] border border-slate-200 text-xs">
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

              {/* Core Curriculum Modules */}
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
                  className="w-1/2 sm:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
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
                  <span>Inquire Now</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
