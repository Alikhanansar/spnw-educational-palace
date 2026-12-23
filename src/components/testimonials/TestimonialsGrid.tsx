'use client';

import React, { useEffect, useState } from 'react';
import { testimonialsData } from '@/data/testimonials';
import { Testimonial } from '@/types/testimonial';
import TestimonialCard from './TestimonialCard';
import { ApiTestimonial, testimonialsService } from '@/services';
import { resolveMediaUrl } from '@/utils';

function mapApiTestimonial(item: ApiTestimonial): Testimonial {
  return {
    id: item._id,
    name: item.name,
    role: item.role || 'Student',
    quote: item.quote,
    image: item.image ? resolveMediaUrl(item.image, '') : '',
    course: item.course,
    rating: item.rating,
    session: item.session,
  };
}

export default function TestimonialsGrid() {
  const [items, setItems] = useState<Testimonial[]>(testimonialsData);

  useEffect(() => {
    let isMounted = true;
    testimonialsService
      .list()
      .then((apiItems) => {
        if (!isMounted || !apiItems || apiItems.length === 0) return;

        const mappedApiItems = apiItems.map(mapApiTestimonial);
        const hasAdminSeededItems = apiItems.some(
          (item) => item.source !== 'student'
        );

        if (hasAdminSeededItems) {
          setItems(mappedApiItems);
          return;
        }

        // Preserve the baseline six testimonials intact when DB only holds approved student reviews
        const existingKeys = new Set(
          mappedApiItems.map(
            (item) =>
              `${item.name.trim().toLowerCase()}::${item.quote.trim().toLowerCase()}`
          )
        );
        const baseline = testimonialsData.filter(
          (item) =>
            !existingKeys.has(
              `${item.name.trim().toLowerCase()}::${item.quote.trim().toLowerCase()}`
            )
        );
        setItems([...mappedApiItems, ...baseline]);
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
      {items.map((item) => (
        <TestimonialCard key={item.id} testimonial={item} />
      ))}
    </div>
  );
}
