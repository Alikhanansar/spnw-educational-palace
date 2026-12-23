import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Home, ChevronRight, ShieldCheck } from 'lucide-react';
import { academyData } from '@/data/academy';
import { SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy | SPNW Educational Palace',
  description: 'Privacy policy and data protection guidelines of SPNW Educational Palace, Hayatabad, Peshawar.',
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col w-full bg-[#F5F8FC]">
      {/* Header */}
      <section className="bg-[#061D35] text-white py-12 border-b border-[#082746]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-slate-300">
            <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#F5B83D] transition-colors">
              <Home className="w-3.5 h-3.5 text-[#F5B83D]" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#FFC957] font-medium">Privacy Policy</span>
          </nav>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-[-0.015em] leading-[1.2] text-white mb-2">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Last Updated: Academic Session 2024–2025 • SPNW Educational Palace, Hayatabad, Peshawar
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm space-y-8 text-[15px] sm:text-base text-slate-700 leading-[1.7]">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-amber-50/60 border border-amber-200/60 text-amber-900 text-xs sm:text-sm">
              <ShieldCheck className="w-5 h-5 text-[#D49B28] shrink-0" />
              <span>SPNW Educational Palace values the privacy and confidentiality of its students, guardians, and web visitors.</span>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-lg sm:text-xl tracking-[-0.01em] text-[#061D35]">
                1. Information We Collect
              </h2>
              <p>
                When you apply for admission, register for courses, or submit inquiries via our online forms, we may collect personal details including:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-slate-600 text-sm sm:text-[15px]">
                <li>Student and guardian full names</li>
                <li>Contact phone number, WhatsApp contact, and email address</li>
                <li>Academic level, shift preferences, and prior schooling details</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-lg sm:text-xl tracking-[-0.01em] text-[#061D35]">
                2. Use of Information
              </h2>
              <p>
                Information provided is utilized solely for legitimate educational administration, including:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-slate-600 text-sm sm:text-[15px]">
                <li>Batch scheduling, class placement assessments, and timetable allocation</li>
                <li>Sharing attendance records, examination results, and academic progress with parents</li>
                <li>Official notification of certificate issuance, fee schedules, or holiday circulars</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-lg sm:text-xl tracking-[-0.01em] text-[#061D35]">
                3. Confidentiality & Third-Party Disclosure
              </h2>
              <p>
                We do not sell, rent, or distribute student or guardian records to any third-party marketing agencies. Data is kept strictly confidential within the administrative office of {academyData.name}.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-lg sm:text-xl tracking-[-0.01em] text-[#061D35]">
                4. Inquiries & Contact
              </h2>
              <p>
                If you have questions regarding your data or wish to update contact details, please visit the campus administrative office at {academyData.location.fullAddress} or email us at <a href={`mailto:${academyData.contact.email}`} className="text-[#061D35] font-semibold underline">{academyData.contact.email}</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
