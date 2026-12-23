'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const LazyTeachersPreview = dynamic(() => import('@/components/home/TeachersPreview'), {
  ssr: false,
});
const LazyTestimonials = dynamic(() => import('@/components/home/Testimonials'), {
  ssr: false,
});
const LazyGalleryPreview = dynamic(() => import('@/components/home/GalleryPreview'), {
  ssr: false,
});
const LazyFAQ = dynamic(() => import('@/components/home/FAQ'), {
  ssr: false,
});

function DeferredViewportMount({
  id,
  minHeightClass,
  bgClass,
  children,
}: {
  id: string;
  minHeightClass: string;
  bgClass: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const frame = window.requestAnimationFrame(() => setShouldRender(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (shouldRender) {
    return <>{children}</>;
  }

  return <div id={id} ref={ref} className={`w-full ${minHeightClass} ${bgClass}`} aria-hidden="true" />;
}

export default function DeferredHomeSections() {
  return (
    <>
      <DeferredViewportMount id="teachers-preview" minHeightClass="min-h-[600px]" bgClass="bg-[#F5F8FC]">
        <LazyTeachersPreview />
      </DeferredViewportMount>

      <DeferredViewportMount id="testimonials" minHeightClass="min-h-[420px]" bgClass="bg-[#061D35]">
        <LazyTestimonials />
      </DeferredViewportMount>

      <DeferredViewportMount id="gallery-preview" minHeightClass="min-h-[520px]" bgClass="bg-[#FFFFFF]">
        <LazyGalleryPreview />
      </DeferredViewportMount>

      <DeferredViewportMount id="faq" minHeightClass="min-h-[480px]" bgClass="bg-[#F5F8FC]">
        <LazyFAQ />
      </DeferredViewportMount>
    </>
  );
}
