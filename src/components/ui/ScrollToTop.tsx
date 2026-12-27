'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';

const getScrollThreshold = () => (window.innerWidth < 640 ? 640 : 400);

export default function ScrollToTop() {
  const { isScrolled } = useScrollPosition(getScrollThreshold);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isScrolled) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top of page"
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#061D35] text-[#F5B83D] border border-[#F5B83D]/40 shadow-xl hover:bg-[#082746] transition-colors duration-200 motion-reduce:transition-none cursor-pointer flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}
