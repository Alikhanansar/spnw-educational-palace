import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-[60vh] bg-[#F5F8FC] flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-4">
        {/* Dual-ring branded spinner */}
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-4 border-slate-200" />
          <div className="absolute inset-0 rounded-full border-4 border-[#F5B83D] border-t-transparent animate-spin" />
        </div>
        <div className="flex flex-col items-center text-center">
          <span className="font-serif text-sm font-bold text-[#061D35] tracking-wide">
            SPNW Educational Palace
          </span>
          <span className="text-xs text-[#647B98] mt-0.5">
            Loading academy content...
          </span>
        </div>
      </div>
    </div>
  );
}
