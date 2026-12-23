import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'gold' | 'navy' | 'blue' | 'outline' | 'success';
  size?: 'sm' | 'md';
}

export default function Badge({
  children,
  className,
  variant = 'gold',
  size = 'md',
  ...props
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center font-bold tracking-wider uppercase rounded-full shrink-0';

  const variants = {
    gold: 'bg-[#F5B83D]/15 text-[#D49B28] border border-[#F5B83D]/30',
    navy: 'bg-[#061D35] text-[#F5B83D] border border-[#082746]',
    blue: 'bg-[#082746] text-white border border-blue-500/20',
    outline: 'bg-transparent text-slate-700 border border-slate-300',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  };

  const sizes = {
    sm: 'text-[10px] px-2.5 py-0.5',
    md: 'text-xs px-3 py-1',
  };

  return (
    <span className={cn(baseStyles, variants[variant], sizes[size], className)} {...props}>
      {children}
    </span>
  );
}
