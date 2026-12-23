import React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export default function Input({
  label,
  error,
  helperText,
  id,
  className,
  required,
  ...props
}: InputProps) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full flex flex-col space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-slate-700 tracking-wide">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        id={inputId}
        required={required}
        className={cn(
          'w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#061D35] placeholder:text-slate-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#F5B83D]/50 focus:border-[#F5B83D]',
          error ? 'border-red-400 focus:ring-red-400/50 focus:border-red-500' : 'border-slate-200',
          className
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-600 font-medium">{error}</span>}
      {!error && helperText && <span className="text-xs text-slate-500">{helperText}</span>}
    </div>
  );
}
