import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { academyData } from '@/data/academy';

export default function ContactInfoCards() {
  const cards = [
    {
      icon: MapPin,
      title: 'Visit Campus',
      subtitle: 'Hayatabad, Peshawar',
      description: academyData.location.fullAddress,
      actionText: 'Get Directions',
      actionHref: academyData.location.googleMapsUrl,
    },
    {
      icon: Phone,
      title: 'Call Helpline',
      subtitle: 'Admissions Office',
      description: academyData.contact.phonePrimary,
      actionText: 'Call Admissions',
      actionHref: `tel:${academyData.contact.phonePrimary}`,
    },
    {
      icon: Mail,
      title: 'Email Us',
      subtitle: 'Official Inquiries',
      description: `${academyData.contact.email}`,
      actionText: 'Send an Email',
      actionHref: `mailto:${academyData.contact.email}`,
    },
    {
      icon: Clock,
      title: 'Campus Hours',
      subtitle: 'Working Timings',
      description: `${academyData.timings.weekday}`,
      actionText: 'Counseling Available',
      actionHref: academyData.contact.whatsappLink,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-navy-card hover:shadow-navy-elevated hover:border-[#F5B83D]/50 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#061D35] text-[#F5B83D] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-md">
                <Icon className="w-6 h-6" />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-[#D49B28] block mb-1">
                {card.subtitle}
              </span>

              <h3 className="font-heading font-bold text-lg text-[#061D35] mb-2 leading-snug">
                {card.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#647B98] leading-relaxed">
                {card.description}
              </p>
            </div>

            <div className="pt-5 mt-4 border-t border-slate-100">
              <a
                href={card.actionHref}
                className="text-xs font-bold text-[#061D35] group-hover:text-[#D49B28] transition-colors inline-flex items-center gap-1"
              >
                <span>{card.actionText}</span>
                <span>→</span>
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
