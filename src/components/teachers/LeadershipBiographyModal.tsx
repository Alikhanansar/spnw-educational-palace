'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useAccessibleOverlay } from '@/hooks/useAccessibleOverlay';
import {
  X,
  Award,
  GraduationCap,
  Building2,
  CheckCircle2,
  MessageCircle,
  BookOpen,
  MapPin,
  Calendar,
  Sparkles
} from 'lucide-react';
import { ManagingDirector, getCropCoordinates } from '@/data/teachersData';
import { academyData } from '@/data/academy';

interface LeadershipBiographyModalProps {
  director: ManagingDirector | null;
  isOpen: boolean;
  onClose: () => void;
  onInquire?: (title: string) => void;
}

export default function LeadershipBiographyModal({
  director,
  isOpen,
  onClose,
  onInquire,
}: LeadershipBiographyModalProps) {
  const [imgSrc, setImgSrc] = useState<string>('');
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (director) {
      setImgSrc(director.image);
    }
  }, [director]);

  useAccessibleOverlay({
    isOpen: Boolean(isOpen && director),
    onClose,
    containerRef: dialogRef,
    initialFocusRef: closeButtonRef,
  });

  if (!director || typeof document === 'undefined') return null;

  const fallback = director.fallbackImage || '/images/directors/rahmat-ullah.jpeg';
  const crop = getCropCoordinates(director);

  // Split multi-paragraph biography into clean paragraphs
  const paragraphs = (director.fullBiography || director.bio)
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          {/* Backdrop with navy blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#041220]/80 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="leadership-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-slate-200 z-10 my-auto flex flex-col max-h-[90vh]"
          >
            {/* Header: Executive Deep Navy with ambient gold and portrait */}
            <div className="relative bg-[#061D35] text-white p-6 sm:p-8 overflow-hidden border-b border-[#082746] shrink-0">
              {/* Subtle ambient glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#F5B83D]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#082746] rounded-full blur-2xl pointer-events-none" />
              <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#F5B83D_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

              {/* Close Button */}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close biography modal"
                className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full bg-white/10 hover:bg-[#F5B83D] text-white hover:text-[#061D35] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6 relative z-10">
                {/* Portrait with Double Gold Ring */}
                <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-2 border-[#F5B83D] ring-4 ring-[#082746] shadow-xl shrink-0 bg-slate-800">
                  <Image
                    src={encodeURI(imgSrc || fallback)}
                    alt={`${director.name} - ${director.designation || director.role}`}
                    fill
                    sizes="150px"
                    style={{
                      objectPosition: `${crop.bgX}% ${crop.bgY}%`,
                    }}
                    className="object-cover"
                    unoptimized
                    onError={() => {
                      if (imgSrc !== fallback) {
                        setImgSrc(fallback);
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061D35]/70 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Director Header Information */}
                <div className="flex flex-col text-center sm:text-left">
                  {/* Eyebrow */}
                  <div className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-1 rounded-full bg-[#082746] border border-[#F5B83D]/40 text-[#F5B83D] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-2.5 self-center sm:self-start shadow-xs">
                    <Award className="w-3.5 h-3.5 text-[#F5B83D]" />
                    <span>Executive Leadership Profile</span>
                  </div>

                  {/* Name */}
                  <h2
                    id="leadership-modal-title"
                    className="font-serif text-2xl sm:text-3xl lg:text-[2rem] font-bold text-white tracking-[-0.015em] leading-[1.2] mb-1"
                  >
                    {director.name}
                  </h2>

                  {/* Official Designation */}
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#F5B83D] mb-3">
                    {director.designation || director.role}
                  </p>

                  {/* Metadata Chips: Department & Qualification */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs">
                    {director.qualification && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 text-slate-200 border border-white/10">
                        <GraduationCap className="w-3.5 h-3.5 text-[#F5B83D] shrink-0" />
                        <span>{director.qualification}</span>
                      </span>
                    )}

                    {director.department && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 text-slate-200 border border-white/10 text-left">
                        <Building2 className="w-3.5 h-3.5 text-[#F5B83D] shrink-0" />
                        <span className="leading-snug">{director.department}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Body: Scrollable Multi-Paragraph Official Biography */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-4 sm:space-y-5 bg-[#FAFBFD] text-slate-700 leading-relaxed text-sm sm:text-base">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200/80">
                <BookOpen className="w-4 h-4 text-[#F5B83D]" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#061D35]">
                  Official Biography &amp; Leadership Record
                </h3>
              </div>

              {paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'text-slate-800 font-medium text-base sm:text-lg leading-relaxed'
                      : 'text-slate-600 leading-relaxed'
                  }
                >
                  {paragraph}
                </p>
              ))}

              {/* Institution Seal Note */}
              <div className="pt-4 mt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#506683]">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F5B83D]" />
                  <span className="font-semibold text-[#061D35]">
                    SPNW Educational Palace — Executive Directorate
                  </span>
                </div>
                <span>Hayatabad, Peshawar</span>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="p-4 sm:p-5 bg-white border-t border-slate-200/90 flex items-center justify-end shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#061D35] bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Close Biography
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
