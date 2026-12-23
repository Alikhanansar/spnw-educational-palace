'use client';

import React, { useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Home, ChevronRight, ArrowRight } from 'lucide-react';

const subscribeNoop = () => () => {};

export default function AboutHero() {
  const prefersReducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const shouldReduceMotion = isClient && Boolean(prefersReducedMotion);

  return (
    <section
      className="relative w-full overflow-hidden bg-[#061D35] text-white border-b border-[#082746]"
      aria-label="About SPNW Educational Palace Hero"
    >
      {/* Background Image Layer: Authentic SPNW Building */}
      <div className="absolute inset-y-0 right-0 z-0 w-full md:w-[46%] lg:w-[42%] xl:w-[36%] xl:max-w-[490px]">
        <Image
          src="/images/about/spnw-building-about-2026.jpeg"
          alt="SPNW Educational Palace Campus Building, Hayatabad, Peshawar"
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 42vw, 490px"
          className="object-cover object-[center_42%]"
        />

        {/* Smooth Navy Blend on Left Edge (Tablet/Desktop) & Readable Scrim (Mobile) */}
        <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-[#061D35] via-[#061D35]/70 via-25% to-transparent" />
        <div className="absolute inset-0 md:hidden bg-gradient-to-t from-[#061D35]/95 via-[#061D35]/78 to-[#061D35]/45" />
      </div>

      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/4 z-0 h-80 w-80 rounded-full bg-[#F5B83D]/10 blur-3xl" />

      {/* Decorative Gold & Navy Angled Stripes (Bottom-Right Accent) */}
      <div className="pointer-events-none absolute bottom-0 right-0 z-10 hidden sm:block">
        <svg
          className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28"
          viewBox="0 0 320 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <polygon points="140,320 180,320 320,180 320,140" fill="#F5B83D" opacity="0.95" />
          <polygon points="190,320 230,320 320,230 320,190" fill="#061D35" opacity="0.9" />
          <polygon points="240,320 270,320 320,270 320,240" fill="#F5B83D" opacity="0.85" />
          <polygon points="280,320 320,320 320,280" fill="#082746" opacity="0.95" />
        </svg>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pt-10 sm:pb-24 lg:pt-16 lg:pb-28 min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] xl:min-h-[620px] flex flex-col justify-center">
        {/* Breadcrumb Navigation */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
          className="mb-8 sm:mb-12 flex items-center gap-2 text-xs sm:text-sm text-slate-300"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 hover:text-[#F5B83D] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F5B83D] rounded"
          >
            <Home className="w-4 h-4 text-[#F5B83D]" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-white font-medium" aria-current="page">
            About
          </span>
        </motion.nav>

        {/* Hero Narrative Block (Left Aligned on Desktop) */}
        <div className="max-w-2xl lg:max-w-xl xl:max-w-2xl my-auto">
          {/* Eyebrow Pill Badge: ABOUT SPNW */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#082746]/85 border border-white/25 backdrop-blur-md mb-6 shadow-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#F5B83D] animate-pulse motion-reduce:animate-none" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              ABOUT SPNW
            </span>
          </motion.div>

          {/* Main Display Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.2 }}
            className="font-sans text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.1rem] font-bold text-white tracking-[-0.015em] leading-[1.15] mb-5"
          >
            SPNW Educational <br />
            <span className="text-[#F5B83D]">Palace</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.3 }}
            className="text-[15px] sm:text-lg text-slate-100 font-normal leading-relaxed max-w-xl mb-9"
          >
            Empowering Minds, Shaping Futures, Inspiring Excellence.
          </motion.p>

          {/* CTA Button: Learn More About Us */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.4 }}
          >
            <Link
              href="#about-institute"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F5B83D] hover:bg-[#FFC957] px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-[#061D35] shadow-lg shadow-[#F5B83D]/25 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:shadow-gold-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC957] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061D35]"
            >
              <span>Learn More About Us</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#061D35]" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
