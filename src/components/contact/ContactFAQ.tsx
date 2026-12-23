'use client';

import React from 'react';
import Accordion from '@/components/ui/Accordion';
import { academyFAQs } from '@/data/faqs';

export default function ContactFAQ() {
  const contactFaqs = academyFAQs.map((f) => ({
    id: f.id,
    title: f.question,
    content: f.answer,
  }));

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#F5B83D] block mb-1">
          Have Questions?
        </span>
        <h3 className="font-heading font-bold text-2xl text-[#061D35]">
          Frequently Asked Questions
        </h3>
      </div>

      <Accordion items={contactFaqs} />
    </div>
  );
}
