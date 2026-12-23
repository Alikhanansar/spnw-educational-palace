'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';

export default function ScrollToTop() {
  const { isScrolled } = useScrollPosition();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isScrolled) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top of page"
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#061D35] text-[#F5B83D] border border-[#F5B83D]/40 shadow-xl hover:bg-[#082746] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
