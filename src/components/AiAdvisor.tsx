'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Bot } from 'lucide-react';
import { useMobileMenuOpen } from '@/hooks/useMobileMenuOpen';

const LazyAiAdvisor = dynamic(() => import('./ai/AiAdvisor'), {
  ssr: false,
});

export default function AiAdvisor() {
  const [hasActivated, setHasActivated] = useState(false);
  const isMobileMenuOpen = useMobileMenuOpen();

  if (hasActivated) {
    return <LazyAiAdvisor initialOpen />;
  }

  return (
    <button
      type="button"
      onClick={() => setHasActivated(true)}
      title="SPNW AI Study Assistant"
      aria-label="Open SPNW AI Study Assistant"
      aria-expanded={false}
      aria-hidden={isMobileMenuOpen || undefined}
      tabIndex={isMobileMenuOpen ? -1 : undefined}
      className={`fixed bottom-[76px] right-4 sm:bottom-[92px] sm:right-6 z-[70] w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#061D35] to-[#0A3055] text-[#F5B83D] border-2 border-[#F5B83D]/60 shadow-[0_10px_30px_rgba(6,29,53,0.45)] flex items-center justify-center hover:scale-105 active:scale-95 hover:border-[#F5B83D] transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 cursor-pointer group ${
        isMobileMenuOpen
          ? 'opacity-0 pointer-events-none invisible lg:opacity-100 lg:pointer-events-auto lg:visible'
          : ''
      }`}
    >
      <div className="relative flex items-center justify-center">
        <Bot className="w-6 h-6 sm:w-7 sm:h-7 text-[#F5B83D] transition-transform group-hover:scale-105 duration-200 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#F5B83D] animate-ping motion-reduce:animate-none motion-reduce:hidden" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#F5B83D]" />
      </div>
    </button>
  );
}
