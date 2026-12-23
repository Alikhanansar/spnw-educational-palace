import React from 'react';
import Link from 'next/link';
import { GraduationCap, Home, BookOpen, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-[#061D35] text-white flex items-center justify-center px-4 sm:px-6 relative overflow-hidden py-16">
      {/* Background glow and grids */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#F5B83D]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 academy-navy-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 text-center max-w-lg space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#082746] to-[#041426] border border-[#F5B83D]/60 flex items-center justify-center mx-auto shadow-xl">
          <GraduationCap className="w-8 h-8 text-[#F5B83D]" />
        </div>

        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#F5B83D] block">
          Error 404 • Page Not Found
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.015em] text-white leading-[1.15]">
          Lost Your Way to <span className="text-[#F5B83D]">Class?</span>
        </h1>

        <p className="text-[15px] sm:text-base text-slate-300 leading-relaxed font-normal">
          The page or educational resource you are looking for does not exist or has been relocated within the academy portal.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] transition-all shadow-md active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold border border-white/30 hover:border-white text-white hover:bg-white/10 transition-all"
          >
            <BookOpen className="w-4 h-4 text-[#F5B83D]" />
            <span>Browse Courses</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
