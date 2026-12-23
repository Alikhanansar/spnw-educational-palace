'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { TeacherRecord, ManagingDirector } from '@/types';
import { getCropCoordinates } from '@/data/teachersData';
import Modal from '@/components/ui/Modal';
import { Award, BookOpen, MessageCircle, GraduationCap, Building2, User } from 'lucide-react';
import { academyData } from '@/data/academy';

interface TeacherProfileModalProps {
  teacher: TeacherRecord | ManagingDirector | null;
  isOpen: boolean;
  onClose: () => void;
  onEnroll?: (course: string) => void;
}

export default function TeacherProfileModal({
  teacher,
  isOpen,
  onClose,
}: TeacherProfileModalProps) {
  const [imgSrc, setImgSrc] = useState<string>('');

  useEffect(() => {
    if (teacher) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setImgSrc(teacher.image);
    }
  }, [teacher]);

  if (!teacher) return null;

  const isDirector = 'department' in teacher && !('category' in teacher);
  const hideWhatsapp =
    'gender' in teacher && (teacher.gender === 'male' || teacher.gender === 'female');
  const designation = teacher.designation || teacher.role;
  const qualification = teacher.qualification;
  const fallback = teacher.fallbackImage || '/images/classrooms/class.jpeg';
  const categoryLabel = ('categoryLabel' in teacher && teacher.categoryLabel)
    ? teacher.categoryLabel
    : (isDirector ? 'Executive Leadership' : 'Faculty Member');
  const specialties = ('specialties' in teacher && teacher.specialties)
    ? teacher.specialties
    : ('department' in teacher && teacher.department ? teacher.department : 'Academic Instruction');

  const fullBioText = ('fullBiography' in teacher && teacher.fullBiography)
    ? teacher.fullBiography
    : teacher.bio;

  const bioParagraphs = fullBioText
    ? fullBioText.split(/\n\n+/).map((p) => p.trim()).filter(Boolean)
    : [];

  const crop = getCropCoordinates(teacher);

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="md">
      <div className="flex flex-col items-center text-center p-2 sm:p-5">
        {/* Profile Avatar with Gold Border */}
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl sm:rounded-3xl overflow-hidden border-4 border-[#F5B83D] shadow-xl mb-4 bg-slate-100 ring-4 ring-[#061D35]/10 shrink-0 flex items-center justify-center">
          {imgSrc || fallback ? (
            <Image
              src={encodeURI(imgSrc || fallback)}
              alt={`${teacher.name} - ${designation}`}
              fill
              sizes="160px"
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
          ) : (
            <div className="flex flex-col items-center justify-center text-[#061D35]/50">
              <User className="w-12 h-12 mb-1" aria-hidden="true" />
              <span className="text-[10px] font-bold uppercase tracking-wider">SPNW Faculty</span>
            </div>
          )}
        </div>

        {/* Category Pill */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#061D35] text-[#F5B83D] text-[11px] font-bold uppercase tracking-wider border border-[#F5B83D]/30 mb-3 shadow-xs">
          {isDirector ? <Award className="w-3.5 h-3.5 text-[#F5B83D]" /> : <GraduationCap className="w-3.5 h-3.5 text-[#F5B83D]" />}
          <span>{categoryLabel}</span>
        </div>

        {/* Name & Official Designation */}
        <h3 className="font-serif font-bold text-2xl sm:text-3xl tracking-[-0.015em] text-[#061D35] mb-1 leading-[1.2]">
          {teacher.name}
        </h3>
        <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#D49B28] mb-3">
          {designation}
        </p>

        {/* Qualification badge if present */}
        {qualification && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F5F8FC] border border-slate-200 text-xs font-semibold text-[#061D35] mb-4">
            <GraduationCap className="w-3.5 h-3.5 text-[#F5B83D]" />
            <span>{qualification}</span>
          </div>
        )}

        {/* Full Biography Container */}
        <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-[#F8FAFC] border border-slate-200/90 w-full text-left mb-4 shadow-xs max-h-[42vh] overflow-y-auto">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#061D35] mb-2.5 flex items-center gap-1.5 sticky top-0 bg-[#F8FAFC] py-1 border-b border-slate-200/60">
            <BookOpen className="w-3.5 h-3.5 text-[#F5B83D]" />
            <span>{isDirector ? 'Executive Leadership Biography' : 'Professional Profile & Biography'}</span>
          </h4>
          <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-3">
            {bioParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-slate-700 leading-relaxed font-normal">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Key Specialties or Focus Area */}
        <div className="w-full text-left p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-amber-50/80 border border-amber-200/90 mb-5">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-amber-900 mb-1 flex items-center gap-1.5">
            {isDirector ? <Building2 className="w-3.5 h-3.5 text-amber-600" /> : <Award className="w-3.5 h-3.5 text-amber-600" />}
            <span>{isDirector ? 'Governance & Institutional Scope' : 'Core Focus & Specialty'}</span>
          </h4>
          <p className="text-xs sm:text-sm text-amber-950 font-semibold">
            {specialties}
          </p>
        </div>

        {/* Actions */}
        <div
          className={`flex flex-col sm:flex-row items-center gap-3 w-full pt-2 border-t border-slate-100 ${
            hideWhatsapp ? 'justify-end' : 'justify-between'
          }`}
        >
          {!hideWhatsapp && (
            <a
              href={academyData.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#061D35] bg-[#FAFBFD] border border-slate-300 hover:border-[#F5B83D] hover:bg-[#F5B83D] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Inquire About Classes</span>
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#061D35] bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            Close Biography
          </button>
        </div>
      </div>
    </Modal>
  );
}
