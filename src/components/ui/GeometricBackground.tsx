import React from 'react';
import { cn } from '@/lib/utils';

export interface GeometricBackgroundProps {
  variant?: 'navy' | 'light' | 'gold';
  className?: string;
  children?: React.ReactNode;
}

export default function GeometricBackground({
  variant = 'navy',
  className,
  children,
}: GeometricBackgroundProps) {
  const variants = {
    navy: 'bg-[#061D35] academy-navy-grid text-white',
    light: 'bg-[#F5F8FC] academy-grid-pattern text-[#061D35]',
    gold: 'bg-gradient-to-br from-[#082746] via-[#061D35] to-[#041426] text-white',
  };

  return (
    <div className={cn('relative overflow-hidden', variants[variant], className)}>
      {/* Decorative ambient glows */}
      {variant !== 'light' && (
        <>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#F5B83D]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#082746]/80 rounded-full blur-3xl pointer-events-none" />
        </>
      )}
      {children}
    </div>
  );
}
