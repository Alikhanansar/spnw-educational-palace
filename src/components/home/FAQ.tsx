'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Accordion from '@/components/ui/Accordion';
import { academyFAQs } from '@/data/faqs';

export default function FAQ() {
  const accordionItems = academyFAQs.map((faq) => ({
    id: faq.id,
    title: faq.question,
    content: faq.answer,
  }));

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 bg-[#F5F8FC] text-[#061D35] font-sans border-t border-slate-200/70"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start">
          {/* Left Editorial Introduction & Counselor CTA Column */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <span className="w-6 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8F5E06]">
                GOT QUESTIONS?
              </span>
            </div>

            <h2
              id="faq-heading"
              className="font-sans text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-[-0.015em] text-[#061D35] leading-[1.18]"
            >
              Frequently Asked Questions
            </h2>

            <p className="mt-4 text-[15px] sm:text-base text-[#475569] leading-[1.7] max-w-xl">
              Everything you need to know about our courses, admissions process, certifications, and
              campus timings.
            </p>

            {/* Restrained Admissions Counselor CTA */}
            <div className="mt-7 rounded-2xl bg-white border border-slate-200/90 border-l-[3px] border-l-[#F5B83D] p-5 shadow-xs">
              <p className="font-sans text-sm font-bold text-[#061D35]">
                Still have questions?
              </p>

              <div className="mt-3">
                <Link
                  href="/contact"
                  className="inline-flex flex-wrap items-center justify-center gap-2 min-h-11 px-4 py-2.5 rounded-full bg-[#061D35] hover:bg-[#082746] text-white text-xs sm:text-sm font-semibold transition-colors duration-200 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E06] focus-visible:ring-offset-2 focus-visible:ring-offset-white group"
                >
                  <span>Talk to an admissions counselor</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#F5B83D] shrink-0 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Six-Item Editorial Accordion Column */}
          <div className="lg:col-span-7">
            <Accordion items={accordionItems} variant="editorial" />
          </div>
        </div>
      </div>
    </section>
  );
}