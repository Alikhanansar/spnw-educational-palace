import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  centered?: boolean;
  theme?: 'light' | 'dark';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  centered = false,
  theme = 'light',
  className,
}: SectionHeadingProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        'space-y-3.5',
        centered ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl',
        className
      )}
    >
      {/* Eyebrow Pill */}
      {eyebrow && (
        <div
          className={cn(
            'inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase',
            isDark
              ? 'bg-[#082746] text-[#F5B83D] border border-[#F5B83D]/30'
              : 'bg-[#061D35]/5 text-[#061D35] border border-[#061D35]/15'
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F5B83D]" />
          <span>{eyebrow}</span>
        </div>
      )}

      {/* Main Title */}
      <h2
        className={cn(
          'font-serif text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-[-0.015em] leading-[1.2]',
          isDark ? 'text-white' : 'text-[#061D35]'
        )}
      >
        {title}{' '}
        {highlight && (
          <span className="text-[#F5B83D] bg-clip-text text-transparent bg-gradient-to-r from-[#F5B83D] to-[#FFC957]">
            {highlight}
          </span>
        )}
      </h2>

      {/* Description */}
      {description && (
        <p
          className={cn(
            'text-base sm:text-lg leading-relaxed',
            isDark ? 'text-slate-300' : 'text-slate-600'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
