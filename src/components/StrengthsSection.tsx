import React from 'react';
import SectionHeader from '@/components/SectionHeader';
import { institutionalPillars } from '@/data/academy';
import { 
  BookOpen, 
  GraduationCap, 
  ClipboardCheck, 
  Building2, 
  LineChart, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  GraduationCap,
  ClipboardCheck,
  Building2,
  LineChart,
  ShieldCheck,
};

export default function StrengthsSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#F5F7FB] relative overflow-hidden" aria-labelledby="strengths-heading">
      {/* Background Accent Grids */}
      <div className="absolute inset-0 academy-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeader
          eyebrow="Pedagogical Distinction"
          title="Why Aspiring Scholars Choose SPNW Educational Palace"
          description="A structured, discipline-led academic environment designed to foster deep conceptual mastery rather than superficial memorization."
          centered
        />

        {/* 6 Core Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {institutionalPillars.map((pillar, idx) => {
            const Icon = iconMap[pillar.iconName] || BookOpen;
            return (
              <div
                key={idx}
                className="group relative flex flex-col bg-white rounded-2xl p-7 border border-slate-200/80 shadow-navy-card hover:shadow-navy-elevated hover:border-[#D4A017]/50 transition-all duration-300"
              >
                {/* Icon Badge */}
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#0B1730] text-[#D4A017] group-hover:bg-[#13264A] group-hover:text-[#F4CF72] transition-colors mb-5 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Title */}
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1730] group-hover:text-[#13264A] transition-colors mb-3">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>

                {/* Subtle Bottom Gold Accent */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-medium text-[#D4A017]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Academy Standard</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
