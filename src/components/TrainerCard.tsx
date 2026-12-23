import React from 'react';
import Image from 'next/image';
import { Trainer } from '@/types';
import { 
  GraduationCap, 
  Award, 
  Clock, 
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import Card3DTilt from '@/components/animations/Card3DTilt';

interface TrainerCardProps {
  trainer: Trainer;
  onSelect?: (trainerName: string) => void;
}

export default function TrainerCard({ trainer, onSelect }: TrainerCardProps) {
  return (
    <Card3DTilt className="h-full" maxTilt={6} glare={true}>
      <div className="flex flex-col bg-white rounded-2xl border border-slate-200/90 shadow-navy-card hover:shadow-navy-elevated hover:border-[#F5B83D] transition-all duration-300 overflow-hidden group h-full justify-between">
      {/* Image Container with Luxury Badge */}
      <div className="relative w-full aspect-[16/10] bg-slate-100 overflow-hidden">
        <Image
          src={trainer.image}
          alt={`${trainer.name} - ${trainer.designation}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#061D35]/80 via-transparent to-transparent opacity-70" />

        {/* Experience Badge */}
        <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#061D35]/90 backdrop-blur-md text-[#F5B83D] border border-[#F5B83D]/40 shadow-sm">
          <Award className="w-3 h-3 text-[#F5B83D]" />
          <span>{trainer.experienceYears}+ Years Experience</span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
        <div>
          {/* Department */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5B83D]">
              {trainer.department}
            </span>
          </div>

          {/* Name */}
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#061D35] group-hover:text-[#F5B83D] transition-colors leading-snug mb-1">
            {trainer.name}
          </h3>

          {/* Designation */}
          <p className="text-xs sm:text-sm font-semibold text-slate-700 mb-2.5">
            {trainer.designation}
          </p>

          {/* Qualification Pill */}
          <div className="flex items-start gap-2 p-2.5 rounded-xl bg-[#F5F8FC] border border-slate-200/80 text-xs text-slate-700 mb-3.5">
            <GraduationCap className="w-3.5 h-3.5 text-[#F5B83D] shrink-0 mt-0.5" />
            <span className="leading-snug font-medium">{trainer.qualification}</span>
          </div>

          {/* Bio */}
          <p className="text-xs sm:text-sm text-[#506683] leading-relaxed mb-4 line-clamp-2">
            {trainer.bio}
          </p>

          {/* Specialization Tags */}
          <div className="space-y-1.5 mb-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Key Academic Focus
            </p>
            <div className="flex flex-wrap gap-1.5">
              {trainer.specialization.map((spec, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-50 text-slate-700 border border-slate-200"
                >
                  <CheckCircle className="w-3 h-3 text-[#F5B83D]" />
                  <span>{spec}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Office Hours Footer */}
        <div className="pt-3 border-t border-slate-100 mt-auto flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#F5B83D] shrink-0" />
            <span className="truncate">Office: {trainer.officeHours}</span>
          </div>
          {onSelect && (
            <button
              type="button"
              onClick={() => onSelect(trainer.name)}
              className="font-semibold text-[#061D35] hover:text-[#F5B83D] transition-colors inline-flex items-center gap-1"
            >
              <span>Connect</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
      </div>
    </Card3DTilt>
  );
}
