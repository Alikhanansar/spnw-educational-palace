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
        className="inline-flex items-center justify-center gap-2.5 min-h-11 px-7 py-3 rounded-full font-bold text-sm sm:text-base bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] shadow-lg shadow-[#F5B83D]/25 transition-colors duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#061D35]"
      >
        <PenLine className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
        <span>Write a Review</span>
      </button>

      <WriteReviewModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
