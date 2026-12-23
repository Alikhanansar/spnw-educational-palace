import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Home, ChevronRight, FileText } from 'lucide-react';
import { academyData } from '@/data/academy';
import { SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Admission & Code of Conduct | SPNW Educational Palace',
  description: 'Admission terms, academic rules, and campus code of conduct at SPNW Educational Palace, Hayatabad, Peshawar.',
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
};

export default function TermsPage() {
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
            <span className="text-[#FFC957] font-medium">Terms of Admission</span>
          </nav>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-[-0.015em] leading-[1.2] text-white mb-2">
            Terms of Admission & Code of Conduct
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            SPNW Educational Palace • {academyData.location.fullAddress}
          </p>
        </div>
      </section>

      {/* Terms Body */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm space-y-8 text-[15px] sm:text-base text-slate-700 leading-[1.7]">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm">
              <FileText className="w-5 h-5 text-[#F5B83D] shrink-0" />
              <span>By enrolling in any program at SPNW Educational Palace, students and guardians agree to adhere to these foundational principles.</span>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-lg sm:text-xl tracking-[-0.01em] text-[#061D35]">
                1. Attendance & Class Punctuality
              </h2>
              <p>
                Regular attendance is essential for language mastery and IT lab skill acquisition. Students must maintain a minimum attendance of 80% to qualify for official course completion certificates and exam certifications.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-lg sm:text-xl tracking-[-0.01em] text-[#061D35]">
                2. Campus Discipline & Environment
              </h2>
              <p>
                SPNW Educational Palace fosters an atmosphere of mutual respect, intellectual rigor, and discipline. Respectful behavior towards fellow students, teachers, and campus staff is mandatory at all times.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-lg sm:text-xl tracking-[-0.01em] text-[#061D35]">
                3. Lab & Learning Equipment Safety
              </h2>
              <p>
                Students using computer lab terminals, projectors, and library materials must handle all facilities with care. Tampering with institutional software or hardware configurations is strictly prohibited.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-lg sm:text-xl tracking-[-0.01em] text-[#061D35]">
                4. Fees & Certification
              </h2>
              <p>
                Tuition fees must be settled at the commencement of each batch term according to the assigned fee challan. Certificates are awarded strictly upon successful completion of curriculum assessments and clear financial standing.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>{academyData.name} • Hayatabad, Peshawar</span>
              <Link href="/courses" className="text-[#061D35] font-bold hover:underline">
                Explore Courses →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
