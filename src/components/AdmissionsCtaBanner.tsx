import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Phone,
  MapPin,
  Calendar,
  Sparkles,
  MessageCircle
} from 'lucide-react';
import { academyData } from '@/data/academy';

export default function AdmissionsCtaBanner() {
  return (
    <section className="py-16 sm:py-20 bg-white" aria-labelledby="cta-banner-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl bg-navy-gradient text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-navy-elevated border border-[#1E335C]">

          {/* Subtle Background Glows */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-[#D4A017]/15 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-[#13264A]/60 blur-3xl pointer-events-none" />
          <div className="absolute inset-0 academy-navy-grid opacity-30 pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#13264A] text-[#F4CF72] border border-[#D4A017]/40 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
              <span>Admissions & Campus Registration Open</span>
            </div>

            {/* Title */}
            <h2 id="cta-banner-heading" className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mb-4">
              Equip Yourself for Academic Distinction at <span className="text-[#F4CF72]">SPNW Palace</span>
            </h2>

            {/* Paragraph */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl">
              Visit our Hayatabad campus to meet our senior faculty, tour the smart lecture rooms and science laboratories, and receive an authentic diagnostic evaluation for your upcoming board or entry test session.
            </p>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact#inquiry"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#D4A017] to-[#F4CF72] text-[#0B1730] hover:brightness-110 active:scale-95 shadow-lg shadow-[#D4A017]/25 transition-all duration-200"
              >
                <span>Submit Admission Inquiry</span>
                <ArrowRight className="w-4 h-4 text-[#0B1730]" />
              </Link>

              <a
                href={academyData.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900/60 border border-emerald-500/30 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Counselor</span>
              </a>

              <a
                href={`tel:${academyData.contact.phonePrimary.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4A017]" />
                <span className="font-mono">{academyData.contact.phonePrimary}</span>
              </a>
            </div>

            {/* Footnote details */}
            <div className="mt-8 pt-6 border-t border-[#1E335C] flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>{academyData.location.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>Campus Consultations: Mon – Sat (2:00 PM – 8:00 PM)</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
