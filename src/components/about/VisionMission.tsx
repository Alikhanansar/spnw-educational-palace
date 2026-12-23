'use client';

import React, { useSyncExternalStore } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Eye, Rocket } from 'lucide-react';

const subscribeNoop = () => () => {};

export default function VisionMission() {
  const prefersReducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const shouldReduceMotion = isClient && Boolean(prefersReducedMotion);

  return (
    <section
      className="relative bg-[#F5F8FC] py-20 sm:py-24 lg:py-28 overflow-hidden border-t border-slate-200/70"
      aria-label="SPNW Vision and Mission"
    >
      {/* Subtle World Map Silhouette Watermark in Background */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-[0.06]">
        <svg
          viewBox="0 0 1000 500"
          className="w-full h-full max-w-6xl object-contain text-[#061D35]"
          fill="currentColor"
        >
          {/* Stylized world continents silhouette */}
          <path d="M150,120 Q180,90 230,100 Q260,130 240,180 Q210,210 160,200 Q130,160 150,120 Z" />
          <path d="M220,240 Q250,220 280,260 Q290,320 250,380 Q220,390 200,340 Q190,280 220,240 Z" />
          <path d="M450,100 Q520,70 560,110 Q580,160 520,180 Q460,170 450,100 Z" />
          <path d="M480,200 Q560,180 580,250 Q560,340 500,370 Q450,330 460,240 Q460,210 480,200 Z" />
          <path d="M600,80 Q720,60 820,110 Q860,180 800,230 Q720,220 660,170 Q600,140 600,80 Z" />
          <path d="M740,280 Q820,270 850,330 Q830,400 760,390 Q720,340 740,280 Z" />
          {/* Subtle connecting meridian lines */}
          <circle cx="500" cy="250" r="220" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.4" />
          <line x1="200" y1="250" x2="800" y2="250" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-10 xl:gap-12 items-stretch pt-6">
          {/* =============================================================
              CARD 1: OUR VISION
              ============================================================= */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6, ease: 'easeOut' }}
            className="group relative flex flex-col justify-between rounded-[2rem] border border-slate-200/90 bg-white shadow-xl shadow-[#061D35]/06 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-[#F5B83D]/60 hover:shadow-2xl"
          >
            {/* Top Center Navy Circle Badge with Gold Eye Icon */}
            <div className="relative -mt-10 mx-auto z-10 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-[#061D35] text-[#F5B83D] shadow-xl transition-transform duration-300 motion-reduce:transition-none group-hover:scale-105 motion-reduce:group-hover:scale-100">
              <Eye className="h-9 w-9 text-[#F5B83D]" strokeWidth={2.2} />
            </div>

            {/* Content Body */}
            <div className="flex flex-col items-center px-6 pt-5 pb-8 sm:px-10 lg:px-12 text-center">
              {/* Eyebrow Label with Gold Flanking Lines */}
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="w-8 sm:w-10 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-[#061D35]">
                  OUR VISION
                </span>
                <span className="w-8 sm:w-10 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
              </div>

              {/* Title */}
              <h3 className="font-sans text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-[-0.015em] leading-[1.22] text-[#061D35] mb-4">
                Inspiring a <span className="text-[#8F5E06]">Brighter Future</span>
              </h3>

              {/* Description Text */}
              <p className="text-[15px] sm:text-[16.5px] leading-[1.7] text-[#4B6078] max-w-xl">
                To become a leading centre of educational excellence, recognized for empowering
                individuals with knowledge, practical skills, confidence, and strong values. We
                envision a future where every learner has the opportunity to discover their
                potential, overcome challenges, and contribute positively to society.
              </p>
            </div>

            {/* Custom Bottom Wave Accent: Deep Navy Fill with Gold Border Stripe */}
            <div className="w-full mt-auto overflow-hidden rounded-b-[2rem]">
              <svg
                viewBox="0 0 500 52"
                preserveAspectRatio="none"
                className="w-full h-11 sm:h-13 block"
              >
                {/* Navy Fill Wave */}
                <path
                  d="M0,52 L500,52 L500,14 C360,42 180,6 0,36 Z"
                  fill="#061D35"
                />
                {/* Gold Accent Stripe */}
                <path
                  d="M0,36 C180,6 360,42 500,14"
                  stroke="#F5B83D"
                  strokeWidth="4"
                  fill="none"
                />
              </svg>
            </div>
          </motion.article>

          {/* =============================================================
              CARD 2: OUR MISSION
              ============================================================= */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="group relative flex flex-col justify-between rounded-[2rem] border border-slate-200/90 bg-white shadow-xl shadow-[#061D35]/06 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-[#F5B83D]/60 hover:shadow-2xl"
          >
            {/* Top Center Navy Circle Badge with Gold Rocket Icon */}
            <div className="relative -mt-10 mx-auto z-10 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-[#061D35] text-[#F5B83D] shadow-xl transition-transform duration-300 motion-reduce:transition-none group-hover:scale-105 motion-reduce:group-hover:scale-100">
              <Rocket className="h-9 w-9 text-[#F5B83D]" strokeWidth={2.2} />
            </div>

            {/* Content Body */}
            <div className="flex flex-col items-center px-6 pt-5 pb-8 sm:px-10 lg:px-12 text-center">
              {/* Eyebrow Label with Gold Flanking Lines */}
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="w-8 sm:w-10 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-[#061D35]">
                  OUR MISSION
                </span>
                <span className="w-8 sm:w-10 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
              </div>

              {/* Title */}
              <h3 className="font-sans text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-[-0.015em] leading-[1.22] text-[#061D35] mb-4">
                Educating, <span className="text-[#8F5E06]">Empowering, and Transforming</span>
              </h3>

              {/* Description Text */}
              <p className="text-[15px] sm:text-[16.5px] leading-[1.7] text-[#4B6078] max-w-xl">
                Our mission is to provide accessible, quality-oriented, and skill-based education
                through effective teaching, dedicated faculty, and a supportive learning
                environment. We strive to develop students&apos; English communication abilities,
                computer literacy, creativity, handwriting, and academic knowledge while nurturing
                confidence, discipline, and a passion for lifelong learning.
              </p>
            </div>

            {/* Custom Bottom Wave Accent: Deep Navy Fill with Gold Border Stripe */}
            <div className="w-full mt-auto overflow-hidden rounded-b-[2rem]">
              <svg
                viewBox="0 0 500 52"
                preserveAspectRatio="none"
                className="w-full h-11 sm:h-13 block"
              >
                {/* Navy Fill Wave */}
                <path
                  d="M0,52 L500,52 L500,14 C360,42 180,6 0,36 Z"
                  fill="#061D35"
                />
                {/* Gold Accent Stripe */}
                <path
                  d="M0,36 C180,6 360,42 500,14"
                  stroke="#F5B83D"
                  strokeWidth="4"
                  fill="none"
                />
              </svg>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
