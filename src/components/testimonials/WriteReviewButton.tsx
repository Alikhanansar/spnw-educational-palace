'use client';

import React, { useState } from 'react';
import { PenLine } from 'lucide-react';
import WriteReviewModal from './WriteReviewModal';

export default function WriteReviewButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] shadow-lg shadow-[#F5B83D]/25 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <PenLine className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
        <span>Write a Review</span>
      </button>

      <WriteReviewModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
