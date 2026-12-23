import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, ChevronRight, Sparkles, GraduationCap } from 'lucide-react';

export default function ContactHero() {
  return (
    <section className="relative bg-[#061D35] text-white overflow-hidden pt-6 pb-16 lg:pt-8 lg:pb-20 border-b border-[#082746]">
      {/* Subtle Ambient Background Gradients */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#F5B83D]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-[#082746]/80 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 academy-navy-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs sm:text-sm text-slate-300">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 hover:text-[#F5B83D] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F5B83D] rounded"
          >
            <Home className="w-4 h-4 text-[#F5B83D]" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          <span className="text-[#F5B83D] font-medium" aria-current="page">
            Contact
          </span>
        </nav>

        {/* Hero Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left items-start">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[#F5B83D] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#F5B83D]">
                GET IN TOUCH
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-[1.15]">
              Let&apos;s Start Your
              <br />
              <span className="text-[#F5B83D]">Learning Journey</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              Have questions about our courses or admissions? We&apos;re here to help you find the right learning path. Reach out to our team and we&apos;ll be happy to assist you.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs sm:text-sm text-slate-200">
              <div className="w-8 h-8 rounded-full bg-[#082746] border border-[#F5B83D]/60 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[#F5B83D]" />
              </div>
              <span>Admissions Counseling &amp; Free Placement Tests Available</span>
            </div>
          </div>

          {/* Right Column Visual (5 cols) */}
          <div className="lg:col-span-5 relative w-full">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#082746] bg-[#041426] group">
              <Image
                src="/images/classrooms/class2.jpeg"
                alt="SPNW Educational Palace interactive classroom session in Hayatabad, Peshawar"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061D35]/75 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-4 right-5 pointer-events-none select-none">
                <div className="bg-[#061D35]/85 backdrop-blur-md px-3.5 py-2 rounded-xl border border-[#F5B83D]/50 shadow-lg flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#082746] to-[#041426] border border-[#F5B83D]/60 flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-[#F5B83D]" />
                  </div>
                  <div>
                    <span className="block font-serif text-xs font-bold text-white leading-tight">
                      SPNW Educational Palace
                    </span>
                    <span className="block text-[10px] text-[#F5B83D] font-medium leading-tight">
                      Learn • Grow • Succeed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
