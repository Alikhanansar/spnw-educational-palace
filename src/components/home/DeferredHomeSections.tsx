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
  placeholder,
  children,
}: {
  id: string;
  minHeightClass: string;
  bgClass: string;
  placeholder?: React.ReactNode;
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

  return (
    <div id={id} ref={ref} className={`w-full ${minHeightClass} ${bgClass}`} aria-hidden="true">
      {placeholder}
    </div>
  );
}

export default function DeferredHomeSections() {
  return (
    <>
      <DeferredViewportMount id="teachers-preview" minHeightClass="min-h-[600px]" bgClass="bg-[#F5F8FC]">
        <LazyTeachersPreview />
      </DeferredViewportMount>

      <DeferredViewportMount
        id="testimonials"
        minHeightClass="min-h-[540px] sm:min-h-[560px]"
        bgClass="bg-[#061D35]"
        placeholder={
          <div className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10 sm:mb-14 space-y-3 animate-pulse motion-reduce:animate-none">
              <div className="h-3 w-40 rounded bg-white/15" />
              <div className="h-9 w-72 sm:w-96 max-w-full rounded bg-white/15" />
              <div className="h-4 w-64 sm:w-[28rem] max-w-full rounded bg-white/10" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {[0, 1, 2].map((slot) => (
                <div
                  key={slot}
                  className={`rounded-2xl bg-[#082746] border border-white/10 p-6 sm:p-7 min-h-[268px] flex-col justify-between animate-pulse motion-reduce:animate-none ${
                    slot === 0 ? 'flex' : slot === 1 ? 'hidden md:flex' : 'hidden lg:flex'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="h-7 w-28 rounded-full bg-white/10" />
                    <div className="space-y-2.5">
                      <div className="h-4 w-full rounded bg-white/10" />
                      <div className="h-4 w-5/6 rounded bg-white/10" />
                      <div className="h-4 w-4/6 rounded bg-white/10" />
                    </div>
                  </div>
                  <div className="pt-5 border-t border-white/10 flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full bg-white/10 shrink-0" />
                    <div className="space-y-2 flex-1">
                      <div className="h-4 w-32 rounded bg-white/10" />
                      <div className="h-3 w-24 rounded bg-white/10" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        }
      >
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
