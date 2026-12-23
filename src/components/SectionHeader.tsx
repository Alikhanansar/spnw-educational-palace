import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  theme?: 'light' | 'dark';
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  centered = false,
  theme = 'light',
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <div className={`space-y-3 ${centered ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'}`}>
      {/* Eyebrow */}
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase ${
        isDark 
          ? 'bg-[#13264A] text-[#F4CF72] border border-[#D4A017]/40' 
          : 'bg-[#0B1730]/5 text-[#13264A] border border-[#13264A]/15'
      }`}>
        <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
        <span>{eyebrow}</span>
      </div>

      {/* Title */}
      <h2 className={`font-serif text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight ${
        isDark ? 'text-white' : 'text-[#0B1730]'
      }`}>
        {title}
      </h2>

      {/* Description */}
      {description && (
        <p className={`text-base sm:text-lg leading-relaxed ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}>
          {description}
        </p>
      )}
    </div>
  );
}
