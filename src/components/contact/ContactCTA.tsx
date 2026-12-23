'use client';

import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { academyData } from '@/data/academy';

export default function ContactCTA() {
  return (
    <div className="rounded-3xl bg-[#061D35] text-white p-8 sm:p-12 border border-[#082746] shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="space-y-2 max-w-xl text-center md:text-left">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
          Ready to Visit Our Campus?
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed font-normal">
          Schedule a personalized counseling appointment with our senior language or IT instructors today.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <a
          href={academyData.contact.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] shadow-lg shadow-[#F5B83D]/25 transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Counselor</span>
        </a>

        <a
          href={`tel:${academyData.contact.phonePrimary}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold border border-white/30 hover:border-white text-white hover:bg-white/10 transition-all"
        >
          <Phone className="w-4 h-4" />
          <span>Call Helpline</span>
        </a>
      </div>
    </div>
  );
}
