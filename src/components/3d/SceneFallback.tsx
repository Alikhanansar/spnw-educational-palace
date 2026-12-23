'use client';

import React from 'react';

interface SceneFallbackProps {
  className?: string;
}

export default function SceneFallback({ className = '' }: SceneFallbackProps) {
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {/* Ambient glowing radial orbs */}
      <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-[#F5B83D]/20 via-[#FFC957]/10 to-transparent blur-3xl animate-pulse" />
      <div className="absolute w-48 h-48 rounded-full bg-[#0d3864]/40 blur-2xl -top-10 -right-10" />

      {/* Decorative static golden ring */}
      <div className="relative w-40 h-40 rounded-full border border-[#F5B83D]/30 flex items-center justify-center shadow-gold-glow">
        <div className="w-28 h-28 rounded-full border border-dashed border-[#FFC957]/40 animate-spin [animation-duration:30s]" />
      </div>
    </div>
  );
}
