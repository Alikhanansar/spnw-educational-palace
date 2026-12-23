'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { TeacherRecord } from '@/types';
import { ArrowRight } from 'lucide-react';
import Card3DTilt from '@/components/animations/Card3DTilt';

interface TeacherCardProps {
  teacher: TeacherRecord;
  onSelect?: (teacher: TeacherRecord) => void;
}

export default function TeacherCard({ teacher, onSelect }: TeacherCardProps) {
  const [imgSrc, setImgSrc] = useState(teacher.image);
  const fallback = teacher.fallbackImage || '/images/classrooms/class.jpeg';
  const crop = teacher.cropCoordinates ?? { bgX: 50, bgY: 50, bgSize: 'cover' };

  return (
    <Card3DTilt className="h-full" maxTilt={6} glare={true}>
      <div className="flex flex-col bg-white rounded-2xl border border-slate-200/90 shadow-navy-card hover:shadow-navy-elevated hover:border-[#F5B83D] transition-all duration-300 overflow-hidden group h-full justify-between">
        {/* Teacher Photograph */}
        <div className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden">
          <Image
            src={encodeURI(imgSrc)}
            alt={`${teacher.name} - ${teacher.role}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            style={{
              objectPosition: `${crop.bgX}% ${crop.bgY}%`,
            }}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            unoptimized
            onError={() => {
              if (imgSrc !== fallback) {
                setImgSrc(fallback);
              }
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061D35]/80 via-transparent to-transparent opacity-60" />

          <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#061D35]/90 backdrop-blur-md text-[#F5B83D] border border-[#F5B83D]/40">
            <span>{teacher.categoryLabel}</span>
          </div>

          {teacher.number && (
            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-white text-[10px] font-mono font-medium">
              #{teacher.number}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1 justify-between">
          <div>
            <h3 className="font-heading text-lg font-bold text-[#061D35] group-hover:text-[#082746] transition-colors leading-snug mb-1">
              {teacher.name}
            </h3>
            <p className="text-xs font-semibold text-[#647B98] mb-2">
              {teacher.designation || teacher.role}
            </p>
            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
              {teacher.bio}
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[11px] text-slate-500 font-medium truncate max-w-[150px]">
              {teacher.specialties}
            </span>
            <button
              type="button"
              onClick={() => onSelect?.(teacher)}
              className="text-xs font-bold text-[#061D35] hover:text-[#D49B28] inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </Card3DTilt>
  );
}
