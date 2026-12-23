'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import SectionHeader from '@/components/SectionHeader';
import { facilitiesData } from '@/data/facilities';
import { CheckCircle2, Building, Sparkles } from 'lucide-react';

export default function CampusFacilityShowcase() {
  const [activeFacility, setActiveFacility] = useState(facilitiesData[0]);

  return (
    <section className="py-20 sm:py-24 bg-white relative overflow-hidden" aria-labelledby="facilities-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Campus & Infrastructure"
          title="State-of-the-Art Facilities in Hayatabad, Peshawar"
          description="Designed to support rigorous focus, empirical laboratory experimentation, and uninterrupted revision throughout the academic year."
          centered
        />

        {/* Facility Selector Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2 sm:gap-3">
          {facilitiesData.map((facility) => {
            const isSelected = activeFacility.id === facility.id;
            return (
              <button
                key={facility.id}
                onClick={() => setActiveFacility(facility)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] ${isSelected
                    ? 'bg-[#0B1730] text-[#F4CF72] shadow-md border border-[#D4A017]/40'
                    : 'bg-[#F5F7FB] text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
                  }`}
              >
                {facility.title.split(' ')[0]} {facility.title.split(' ')[1]}
              </button>
            );
          })}
        </div>

        {/* Selected Facility Display Container */}
        <div className="mt-10 bg-[#F5F7FB] rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-navy-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left Image Showcase (7 cols) */}
            <div className="lg:col-span-7 relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-navy-elevated border border-slate-200">
              <Image
                src={activeFacility.image}
                alt={activeFacility.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
                priority
              />
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#0B1730]/90 backdrop-blur-md text-[#F4CF72] border border-[#D4A017]/40 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>{activeFacility.badge}</span>
              </div>
            </div>

            {/* Right Information (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4A017]">
                <Building className="w-4 h-4" />
                <span>Hayatabad Campus Standard</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1730] leading-tight">
                {activeFacility.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                {activeFacility.description}
              </p>

              {/* Verified Feature Checklist */}
              <div className="pt-2 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Infrastructure Features
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {activeFacility.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* Thumbnail Preview Row */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {facilitiesData.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveFacility(item)}
              className={`text-left group rounded-xl p-2.5 transition-all duration-200 border ${activeFacility.id === item.id
                  ? 'border-[#D4A017] bg-white shadow-sm ring-1 ring-[#D4A017]'
                  : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
            >
              <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-2 bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="200px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-xs font-semibold text-[#0B1730] line-clamp-1 group-hover:text-[#13264A]">
                {item.title}
              </p>
              <p className="text-[11px] text-slate-500 line-clamp-1">
                {item.badge}
              </p>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
