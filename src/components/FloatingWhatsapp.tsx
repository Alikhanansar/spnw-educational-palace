"use client";

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { instituteInfo } from '@/data/instituteData';
import { useMobileMenuOpen } from '@/hooks/useMobileMenuOpen';

export default function FloatingWhatsapp() {
  const isMobileMenuOpen = useMobileMenuOpen();
  const rawDigits = instituteInfo.whatsapp.replace(/[^0-9]/g, '');
  const whatsappDigits = rawDigits.startsWith('0') ? `92${rawDigits.slice(1)}` : rawDigits;
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent('Hello SPNW Educational Palace! I am interested in enrolling for a course.')}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      title="Chat with us on WhatsApp"
      aria-label="Chat with SPNW Educational Palace on WhatsApp"
      aria-hidden={isMobileMenuOpen || undefined}
      tabIndex={isMobileMenuOpen ? -1 : undefined}
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[70] w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-200 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 cursor-pointer ${
        isMobileMenuOpen
          ? 'opacity-0 pointer-events-none invisible lg:opacity-100 lg:pointer-events-auto lg:visible'
          : ''
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366]/50 animate-ping motion-reduce:animate-none motion-reduce:hidden pointer-events-none"
      />
      <MessageCircle className="relative z-10 w-6 h-6 sm:w-7 sm:h-7 fill-current text-white" />
    </a>
  );
}
