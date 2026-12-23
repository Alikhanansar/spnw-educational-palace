import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Course } from '@/types';
import {
  Clock,
  Calendar,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Laptop,
} from 'lucide-react';
import Card3DTilt from '@/components/animations/Card3DTilt';

interface CourseCardProps {
  course: Course;
  onEnroll?: (courseTitle: string) => void;
}

const getCourseImage = (course: Course): string => {
  if (course.image) {
    return course.image;
  }
  if (course.category === 'Language & Skills' || course.id.includes('english') || course.id.includes('ielts')) {
    return '/images/courses/english couses imag/spnw series beginner.jpeg';
  }
  if (course.category === 'Computer Science' || course.id.includes('cs') || course.id.includes('python')) {
    return '/images/courses/compter images/Computer course.jpeg';
  }
  if (course.id.includes('mdcat') || course.id.includes('medical')) {
    return '/images/courses/compter images/hero_classroom_student.jpg';
  }
  if (course.id.includes('ecat') || course.id.includes('engineering')) {
    return '/images/courses/compter images/Computer course.jpeg';
  }
  return '/images/courses/compter images/hero_classroom_student.jpg';
};

export default function CourseCard({ course, onEnroll }: CourseCardProps) {
  const isEnglish = course.category === 'Language & Skills';
  const isComputer = course.category === 'Computer Science';
  const courseImage = getCourseImage(course);
  const courseSlug = course.slug || course.id;

  return (
    <Card3DTilt className="h-full" maxTilt={6} glare={true}>
      <div className="group relative flex flex-col justify-between h-full bg-white rounded-2xl border border-slate-200/90 shadow-navy-card hover:shadow-navy-elevated hover:border-[#F5B83D] transition-all duration-300 overflow-hidden">
      {/* Course Thumbnail Image */}
      <div className="relative w-full aspect-square bg-[#FAFBFD] overflow-hidden p-2 flex items-center justify-center border-b border-slate-100">
        <Image
          src={courseImage}
          alt={course.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain"
        />

        {/* Category Badge Overlay */}
        <span
          className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm ${
            isEnglish
              ? 'bg-[#061D35]/90 text-[#FFC957] border border-[#F5B83D]/40'
              : isComputer
              ? 'bg-[#082746]/90 text-cyan-300 border border-cyan-400/30'
              : 'bg-[#041426]/90 text-amber-300 border border-amber-400/30'
          }`}
        >
          {isEnglish ? <BookOpen className="w-3 h-3" /> : isComputer ? <Laptop className="w-3 h-3" /> : null}
          <span>{course.category}</span>
        </span>

        {course.code && (
          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-white text-[10px] font-mono font-medium">
            {course.code}
          </span>
        )}
      </div>

      {/* Course Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-heading font-bold text-lg text-[#061D35] group-hover:text-[#082746] transition-colors leading-snug mb-2">
            <Link href={`/courses/${courseSlug}`} className="hover:underline">
              {course.title}
            </Link>
          </h3>

          <p className="text-xs text-[#647B98] leading-relaxed mb-4 line-clamp-2">
            {course.tagline || course.description}
          </p>

          {/* Key metadata chips */}
          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 pb-4 border-b border-slate-100">
            {course.duration && (
              <div className="flex items-center gap-1.5 truncate">
                <Clock className="w-3.5 h-3.5 text-[#F5B83D] shrink-0" />
                <span className="truncate">{course.duration}</span>
              </div>
            )}
            {course.timing && (
              <div className="flex items-center gap-1.5 truncate">
                <Calendar className="w-3.5 h-3.5 text-[#F5B83D] shrink-0" />
                <span className="truncate">{course.timing}</span>
              </div>
            )}
          </div>

          {/* Highlights Preview */}
          {course.highlights && course.highlights.length > 0 && (
            <ul className="pt-3 space-y-1.5 text-xs text-slate-700">
              {course.highlights.slice(0, 2).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F5B83D] shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Action Row */}
        <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <Link
            href={`/courses/${courseSlug}`}
            className="text-xs font-semibold text-[#061D35] hover:text-[#D49B28] inline-flex items-center gap-1 transition-colors"
          >
            <span>Course Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => onEnroll?.(course.title)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] shadow-sm hover:shadow active:scale-95 transition-all cursor-pointer"
          >
            Enroll Now
          </button>
        </div>
      </div>
      </div>
    </Card3DTilt>
  );
}
