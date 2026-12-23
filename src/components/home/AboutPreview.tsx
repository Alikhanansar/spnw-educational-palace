'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck,
  BookOpenCheck,
  MonitorCheck,
  ShieldCheck,
} from 'lucide-react';
import ScrollReveal from '@/components/animations/ScrollReveal';
import { academyData } from '@/data/academy';

const institutionalHighlights = [
  {
    icon: CalendarCheck,
    title: `Established ${academyData.established}`,
    description: 'Over two decades shaping confident, knowledgeable learners.',
  },
  {
    icon: BookOpenCheck,
    title: 'Concept-First Pedagogy',
    description: 'Practical understanding beyond rote textbook memorization.',
  },
  {
    icon: MonitorCheck,
    title: 'Language & IT Labs',
    description: 'Modern computer workstations and interactive language classes.',
  },
  {
    icon: ShieldCheck,
    title: 'Supportive Campus',
    description: 'Disciplined learning environment in Phase 1, Hayatabad.',
  },
];

export default function AboutPreview() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[#061D35] text-white relative overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Narrative (5 cols) */}
          <ScrollReveal direction="up" delay={0.05} className="lg:col-span-5">
            <div className="flex flex-col space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#F5B83D]">
                  About SPNW
                </span>
              </div>

              <h2
                id="about-heading"
                className="font-serif text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-[-0.015em] text-white leading-[1.2]"
              >
                Empowering Students Since{' '}
                <span className="text-[#F5B83D]">{academyData.established}</span>
              </h2>

              <p className="text-[15px] sm:text-base text-slate-300 leading-[1.7] font-normal">
                Established in May 2003 under the visionary leadership of Chairman Mr. Rahmat Ullah, SPNW Educational Palace stands as a symbol of educational excellence, commitment, and continuous growth—helping learners turn practical skills into lasting opportunities.
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] active:scale-95 shadow-md transition-all duration-200 group"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="w-4 h-4 text-[#061D35] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Center Campus Image (4 cols) */}
          <ScrollReveal direction="up" delay={0.12} className="lg:col-span-4 relative">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-none mx-auto aspect-[3/4] rounded-3xl overflow-hidden border border-white/20 shadow-2xl group bg-[#082746]">
              <Image
                src="/images/home/about-building.webp"
                alt="SPNW Educational Palace Campus Building, Hayatabad, Peshawar"
                fill
                loading="lazy"
                sizes="(max-width: 639px) 340px, (max-width: 1023px) 380px, 400px"
                className="object-cover object-[center_52%] group-hover:scale-105 motion-reduce:group-hover:scale-100 motion-reduce:transition-none transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061D35]/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 inset-x-5 py-2 px-4 rounded-full bg-[#061D35]/90 border border-[#F5B83D]/40 backdrop-blur-md text-center text-xs font-semibold text-[#FFC957] tracking-wider shadow-md">
                Learn • Grow • Succeed
              </div>
            </div>
          </ScrollReveal>

          {/* Right Official Institutional Pillars (3 cols) */}
          <ScrollReveal direction="up" delay={0.18} className="lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {institutionalHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#082746]/65 hover:bg-[#082746] border border-white/10 hover:border-[#F5B83D]/45 transition-colors duration-200"
                  >
                    <div className="w-10 h-10 rounded-xl border border-[#F5B83D]/40 bg-[#061D35] flex items-center justify-center text-[#F5B83D] shrink-0">
                      <Icon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                    </div>

                    <div className="flex flex-col min-w-0">
                      <span className="font-sans text-[15px] sm:text-base font-bold text-white leading-snug">
                        {item.title}
                      </span>
                      <span className="text-xs sm:text-[13px] text-slate-300 leading-relaxed mt-0.5">
                        {item.description}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
