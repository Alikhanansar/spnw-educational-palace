'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  MapPin,
  Navigation,
  Phone,
  Mail,
  Clock,
  MessageCircle,
} from 'lucide-react';
import EnrollmentModal from '@/components/EnrollmentModal';
import ScrollReveal from '@/components/animations/ScrollReveal';
import { academyData } from '@/data/academy';

export default function HomeCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section
        className="relative bg-[#061D35] text-white border-t border-[#082746] overflow-hidden py-14 sm:py-20"
        aria-labelledby="cta-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up" delay={0.08}>
            <div className="rounded-3xl bg-[#082746] border border-white/15 shadow-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-[#F5B83D]/20 text-[#FFC957] border border-[#F5B83D]/30">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Admissions &amp; Course Inquiries</span>
                  </div>

                  <h2
                    id="cta-heading"
                    className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight"
                  >
                    Ready to Start Your Learning Journey?
                  </h2>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                    Have questions about English language levels, international exam preparation, computer &amp; IT diplomas, or class schedules? Connect with our admissions desk for free academic guidance.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-full font-bold text-sm bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] active:scale-95 shadow-lg shadow-[#F5B83D]/25 transition-all duration-200 cursor-pointer"
                  >
                    <span>Enquire / Enroll Now</span>
                    <ArrowRight className="w-4 h-4 text-[#061D35]" />
                  </button>

                  <Link
                    href="/contact#contact-form"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm text-white border border-white/30 hover:border-[#F5B83D] hover:bg-white/10 transition-colors"
                  >
                    <span>Send Detailed Inquiry</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#061D35]/80 border border-[#F5B83D]/25 p-5 sm:p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <h3 className="font-serif text-lg font-bold text-white">
                      Contact &amp; Campus Preview
                    </h3>
                    <Link
                      href="/contact"
                      className="text-xs font-semibold text-[#F5B83D] hover:text-[#FFC957] transition-colors shrink-0"
                    >
                      Contact Page →
                    </Link>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#F5B83D] shrink-0 mt-0.5" aria-hidden="true" />
                      <address className="not-italic leading-relaxed text-slate-200 break-words">
                        <a
                          href={academyData.location.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#FFC957] underline decoration-white/30 underline-offset-2 transition-colors"
                        >
                          {academyData.location.fullAddress}
                        </a>
                      </address>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#F5B83D] shrink-0" aria-hidden="true" />
                      <a
                        href={`tel:${academyData.contact.phonePrimary}`}
                        className="hover:text-white transition-colors"
                      >
                        {academyData.contact.phonePrimary}
                      </a>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[#F5B83D] shrink-0" aria-hidden="true" />
                      <a
                        href={`mailto:${academyData.contact.email}`}
                        className="hover:text-white transition-colors break-all"
                      >
                        {academyData.contact.email}
                      </a>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#F5B83D] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{academyData.timings.weekday}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <a
                    href={academyData.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>

                  <a
                    href={academyData.contact.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/15 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <EnrollmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
