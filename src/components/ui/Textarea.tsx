import React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export default function Textarea({
  label,
  error,
  helperText,
  id,
  className,
  required,
  rows = 4,
  ...props
}: TextareaProps) {
  const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full flex flex-col space-y-1.5">
      {label && (
        <label htmlFor={textareaId} className="text-xs font-semibold text-slate-700 tracking-wide">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        required={required}
        className={cn(
          'w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#061D35] placeholder:text-slate-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#F5B83D]/50 focus:border-[#F5B83D] resize-y',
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
