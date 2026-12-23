'use client';

import React, { useSyncExternalStore } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Trophy,
  ShieldCheck,
  Lightbulb,
  Users,
  Handshake,
  Globe,
  type LucideIcon,
} from 'lucide-react';

interface ValueCardItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const coreValues: ValueCardItem[] = [
  {
    id: 'excellence',
    title: 'Excellence',
    description: 'Maintaining high standards in education and teaching.',
    icon: Trophy,
  },
  {
    id: 'integrity',
    title: 'Integrity',
    description: 'Promoting honesty, respect, and responsibility.',
    icon: ShieldCheck,
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description: 'Embracing modern teaching methods and ideas.',
    icon: Lightbulb,
  },
  {
    id: 'empowerment',
    title: 'Empowerment',
    description: 'Helping every learner recognize and develop their potential.',
    icon: Users,
  },
  {
    id: 'commitment',
    title: 'Commitment',
    description: 'Remaining dedicated to students’ growth and success.',
    icon: Handshake,
  },
  {
    id: 'inclusivity',
    title: 'Inclusivity',
    description: 'Creating a welcoming environment where every learner matters.',
    icon: Globe,
  },
];

const subscribeNoop = () => () => {};

export default function OurValues() {
  const prefersReducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const shouldReduceMotion = isClient && Boolean(prefersReducedMotion);

  return (
    <section
      className="relative overflow-hidden bg-[#061D35] py-20 sm:py-24 lg:py-28 text-white border-t border-[#082746]"
      aria-labelledby="core-values-heading"
    >
      {/* Background Lighting & Grid Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(245,184,61,0.12),transparent_40%),radial-gradient(circle_at_bottom_center,rgba(8,39,70,0.8),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 academy-navy-grid opacity-15" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header: Gold Line — Our Core Values — Gold Line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, ease: 'easeOut' }}
          className="flex items-center justify-center gap-4 sm:gap-6 mb-12 sm:mb-16 lg:mb-20 text-center"
        >
          <span className="w-10 sm:w-16 lg:w-24 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
          <h2
            id="core-values-heading"
            className="font-sans text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-[-0.015em] leading-[1.2] text-white sm:whitespace-nowrap"
          >
            Our <span className="text-[#F5B83D]">Core Values</span>
          </h2>
          <span className="w-10 sm:w-16 lg:w-24 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
        </motion.div>

        {/* 6 Value Cards in Responsive Grid: 6 columns on lg, 3 on md, 2 on sm, 1 on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 lg:gap-4 xl:gap-5">
          {coreValues.map((val, index) => {
            const Icon = val.icon;
            return (
              <motion.article
                key={val.id}
                initial={{ opacity: 0, y: 24 }}
                animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: index * 0.06, ease: 'easeOut' }
                }
                className="group relative flex h-full flex-col items-center rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 text-center shadow-lg shadow-black/10 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-2 motion-reduce:hover:translate-y-0 hover:border-[#F5B83D]/60 hover:shadow-2xl hover:shadow-[#F5B83D]/10"
              >
                {/* Circular Gold Icon Container */}
                <div className="mb-4 flex h-14 w-14 sm:h-15 sm:w-15 items-center justify-center rounded-full border-2 border-[#D49B28] bg-white text-[#061D35] shadow-xs transition-all duration-300 motion-reduce:transition-none group-hover:bg-[#FFF9EE] group-hover:scale-105 motion-reduce:group-hover:scale-100 group-hover:border-[#F5B83D]">
                  <Icon className="h-6 w-6 text-[#061D35] group-hover:text-[#D49B28] transition-colors" strokeWidth={2.2} />
                </div>

                {/* Card Title in Deep Navy */}
                <h3 className="mb-2 font-sans text-lg font-bold tracking-[-0.01em] leading-snug text-[#061D35]">
                  {val.title}
                </h3>

                {/* Card Description */}
                <p className="text-sm leading-relaxed text-[#4B6078] font-normal">
                  {val.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
