import React from 'react';
import Image from 'next/image';
import { MapPin, Compass, ExternalLink } from 'lucide-react';
import { academyData } from '@/data/academy';

export default function LocationSection() {
  return (
    <div className="flex flex-col space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="w-6 h-0.5 bg-[#D4AF37] rounded-full" />
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
            CAMPUS LOCATION
          </span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-[-0.015em] leading-[1.2]">
          Find Us on the Map
        </h2>
      </div>

      {/* Map Card Container */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-sm flex flex-col space-y-4">
        <div className="relative w-full h-64 sm:h-80 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
          <iframe
            title={`SPNW Educational Palace Location Map - ${academyData.location.fullAddress}`}
            src={academyData.location.googleMapsEmbedUrl}
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute top-3 left-3 bg-[#0B1F3A]/92 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#D4AF37]/50 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md pointer-events-none">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>{academyData.name}</span>
          </div>
        </div>

        {/* Address & Get Directions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-1">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#FDF8E7] border border-[#D4AF37]/30 flex items-center justify-center shrink-0 mt-0.5">
              <Compass className="w-5 h-5 text-[#B8921F]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#B8921F]">
                Official Campus Address
              </p>
              <address className="not-italic text-sm font-semibold text-[#0B1F3A] leading-relaxed break-words mt-0.5">
                <a
                  href={academyData.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B8921F] underline decoration-slate-300 underline-offset-2 transition-colors"
                >
                  {academyData.location.fullAddress}
                </a>
              </address>
            </div>
          </div>

          <a
            href={academyData.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get Directions to SPNW Educational Palace on Google Maps"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#D4AF37] hover:bg-[#E0BE4A] text-[#0B1F3A] shadow-sm transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
          >
            <span>Get Directions</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Campus Visual Strip */}
        <div className="p-3 rounded-xl bg-[#F4F7FB] border border-slate-200/80 flex items-center gap-3.5">
          <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border border-slate-200 bg-[#0B1F3A]">
            <Image
              src="/images/hero/hero1.jpeg"
              alt="SPNW Educational Palace Students and Campus"
              fill
              sizes="64px"
              className="object-cover object-center"
            />
          </div>
          <div className="min-w-0">
            <span className="block text-xs font-bold text-[#0B1F3A]">
              {academyData.name}
            </span>
            <span className="block text-xs text-slate-600 leading-snug break-words">
              {academyData.location.street}, {academyData.location.sector}, {academyData.location.city}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
