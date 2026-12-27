'use client';

import React, { useState, useEffect, useCallback, useRef, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  GraduationCap,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import SceneLoader from '@/components/3d/SceneLoader';

const VideoModal = dynamic(() => import('@/components/VideoModal'), {
  ssr: false,
});

interface HeroSlide {
  id: number;
  image: string;
  width: number;
  height: number;
  alt: string;
  objectPosition: string;
}

const AUTOPLAY_DELAY = 5000;
const NEXT_SLIDE_PREFETCH_LEAD = 1200;

// Dedicated authentic SPNW institute hero images: hero1, hero2, and hero3 (optimized WebP)
const slides: HeroSlide[] = [
  {
    id: 1,
    image: '/images/home/hero1.webp',
    width: 1280,
    height: 960,
    alt: 'SPNW Educational Palace graduation ceremony with students holding certificates and graduation caps',
    objectPosition: 'object-[center_20%] lg:object-[center_78%]',
  },
  {
    id: 2,
    image: '/images/home/hero2.webp',
    width: 1280,
    height: 960,
    alt: 'SPNW Educational Palace convocation ceremony with students in graduation robes and caps alongside faculty and directors',
    objectPosition: 'object-[center_20%] lg:object-[center_60%]',
  },
  {
    id: 3,
    image: '/images/home/hero3.webp',
    width: 1280,
    height: 960,
    alt: 'SPNW Educational Palace celebratory graduation gathering with faculty, mentors, and students celebrating achievement',
    objectPosition: 'object-[center_20%] lg:object-[center_60%]',
  },
];

const trustIndicators = [
  'Expert Instructors',
  'Modern Facilities',
  'Practical Learning',
];

const subscribeNoop = () => () => {};

function subscribeCompactViewport(callback: () => void) {
  const mediaQuery = window.matchMedia('(max-width: 1023px)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState<number[]>([0]);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [slideAnnouncement, setSlideAnnouncement] = useState('');
  const touchStartX = useRef<number | null>(null);
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const shouldReduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false
  );
  const isCompactViewport = useSyncExternalStore(
    subscribeCompactViewport,
    () => window.matchMedia('(max-width: 1023px)').matches,
    () => false
  );

  const totalSlides = slides.length;
  const isMotionReduced = isClient && Boolean(shouldReduceMotion);
  const isAutoplayDisabled = isUserPaused || isHoverPaused || isMotionReduced || isVideoModalOpen;
  const shouldAnimateCrossfade = !isMotionReduced;

  const ensureSlideLoaded = useCallback((idx: number) => {
    setLoadedSlides((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  }, []);

  const announceSlide = useCallback((index: number) => {
    setSlideAnnouncement(`Slide ${index + 1} of ${totalSlides}`);
  }, [totalSlides]);

  const goToSlide = useCallback(
    (index: number, announce = false) => {
      ensureSlideLoaded(index);
      setCurrentSlide(index);
      if (announce) announceSlide(index);
    },
    [announceSlide, ensureSlideLoaded]
  );

  const nextSlide = useCallback(
    (announce = false) => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % totalSlides;
        ensureSlideLoaded(next);
        if (announce) announceSlide(next);
        return next;
      });
    },
    [announceSlide, ensureSlideLoaded, totalSlides]
  );

  const prevSlide = useCallback(
    (announce = false) => {
      setCurrentSlide((prev) => {
        const prevIndex = (prev - 1 + totalSlides) % totalSlides;
        ensureSlideLoaded(prevIndex);
        if (announce) announceSlide(prevIndex);
        return prevIndex;
      });
    },
    [announceSlide, ensureSlideLoaded, totalSlides]
  );

  useEffect(() => {
    if (isAutoplayDisabled) return;
    const upcomingIndex = (currentSlide + 1) % totalSlides;
    const prefetchTimeout = window.setTimeout(
      () => ensureSlideLoaded(upcomingIndex),
      Math.max(0, AUTOPLAY_DELAY - NEXT_SLIDE_PREFETCH_LEAD)
    );
    const timeout = window.setTimeout(() => nextSlide(false), AUTOPLAY_DELAY);

    return () => {
      window.clearTimeout(prefetchTimeout);
      window.clearTimeout(timeout);
    };
  }, [currentSlide, isAutoplayDisabled, nextSlide, ensureSlideLoaded, totalSlides]);

  // Scoped keyboard navigation when focus is inside the carousel region
  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
    ) {
      return;
    }

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide(true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide(true);
    }
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (diff > 50) {
      nextSlide(false);
    } else if (diff < -50) {
      prevSlide(false);
    }
    touchStartX.current = null;
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse') setIsHoverPaused(true);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse') setIsHoverPaused(false);
  };

  return (
    <>
      <section
        className="relative w-full min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] xl:min-h-[760px] bg-[#061D35] text-white overflow-hidden flex flex-col justify-between"
        aria-label="Hero Carousel - SPNW Educational Palace"
        aria-roledescription="carousel"
        onKeyDown={handleCarouselKeyDown}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStartX.current = null;
        }}
      >
        {/* Screen-reader status updates for manual slide changes only */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {slideAnnouncement}
        </p>

        {/* 1. Hero Images: Full 4:3 frame above content on <lg; full-bleed background on lg+ */}
        <div className="relative w-full aspect-[4/3] overflow-hidden shrink-0 lg:absolute lg:inset-0 lg:z-0 lg:aspect-auto lg:h-full">
          {slides.map((slide, idx) => {
            const isMounted = idx === 0 || loadedSlides.includes(idx);
            if (!isMounted) return null;
            const isActive = idx === currentSlide;

            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 overflow-hidden ${
                  shouldAnimateCrossfade
                    ? 'transition-opacity duration-700 ease-out'
                    : ''
                } ${isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'}`}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  preload={idx === 0}
                  fetchPriority={idx === 0 ? 'high' : undefined}
                  loading={idx === 0 ? undefined : 'lazy'}
                  sizes="100vw"
                  className={`w-full h-full object-cover ${slide.objectPosition}`}
                />
              </div>
            );
          })}
          <div className="absolute inset-x-0 bottom-0 z-10 h-[10%] pointer-events-none bg-gradient-to-b from-transparent to-[#061D35] lg:hidden" />
        </div>

        {/* 2. Left-Side Slide Progress Indicator (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden xl:flex absolute left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 select-none bg-[#061D35]/55 backdrop-blur-md px-2 py-3 rounded-full border border-white/15"
        >
          <span className="text-[11px] font-bold text-[#F5B83D] tracking-wider font-mono">
            0{currentSlide + 1}
          </span>
          <div className="w-1 h-28 bg-white/20 rounded-full relative overflow-hidden">
            <div
              className="w-full bg-[#F5B83D] rounded-full transition-all duration-500 motion-reduce:transition-none"
              style={{
                height: `${100 / totalSlides}%`,
                transform: `translateY(${currentSlide * 100}%)`,
              }}
            />
          </div>
          <span className="text-[10px] font-semibold text-slate-400 tracking-wider font-mono">
            0{totalSlides}
          </span>
        </div>

        {/* 4. Main Hero Content Composition */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 xl:pl-[4.75rem] min-[1420px]:pl-8 pt-6 sm:pt-8 lg:pt-20 pb-8 flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content Column (7 cols): Heading, Paragraph, Buttons, Trust Indicators */}
            <div className="lg:col-span-7 flex flex-col items-start space-y-5 sm:space-y-6 max-w-2xl">
              {/* Refined Institute Identity Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold tracking-wide bg-[#061D35]/85 text-slate-100 border border-[#F5B83D]/40 lg:backdrop-blur-md shadow-sm">
                <GraduationCap className="w-4 h-4 text-[#F5B83D] shrink-0" />
                <span>English Language Institute &bull; Computer Institute</span>
              </div>

              {/* Subtle Non-Distracting Location Line */}
              <Link
                href="/contact#map-section"
                prefetch={false}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FFC957] transition-colors lg:[text-shadow:0_2px_10px_rgba(6,29,53,0.98),0_1px_3px_rgba(6,29,53,0.98)]"
              >
                <MapPin className="w-3.5 h-3.5 text-[#F5B83D] shrink-0 lg:drop-shadow-[0_1px_3px_rgba(6,29,53,0.95)]" aria-hidden="true" />
                <span>Phase 1, Super Market, Hayatabad, Peshawar</span>
              </Link>

              {/* Main Official Heading */}
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[3.1rem] xl:text-[3.35rem] font-bold tracking-[-0.015em] text-white leading-[1.14] lg:[text-shadow:0_3px_18px_rgba(6,29,53,0.98),0_1px_5px_rgba(6,29,53,0.98)]">
                Build Your Future <br className="hidden sm:inline" />
                with <span className="text-[#F5B83D]">SPNW</span>{' '}
                <span className="text-[#F5B83D] block sm:inline">Educational Palace</span>
              </h1>

              {/* Concise Supporting Official Paragraph */}
              <p className="text-[15px] sm:text-base lg:text-[17px] text-white leading-[1.65] max-w-xl font-medium lg:[text-shadow:0_2px_14px_rgba(6,29,53,0.98),0_1px_4px_rgba(6,29,53,0.98)]">
                Empowering learners in Hayatabad, Peshawar since May 2003 with structured English language mastery, practical computer &amp; IT training, and dedicated mentorship.
              </p>

              {/* Primary & Secondary Call-to-Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-1 w-full sm:w-auto">
                <Link
                  href="/courses"
                  prefetch={false}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-bold text-sm sm:text-base bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] active:scale-95 shadow-lg shadow-[#F5B83D]/25 hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 group"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4 text-[#061D35] group-hover:translate-x-1 transition-transform motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsVideoModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base text-white border border-white/40 hover:border-[#F5B83D] hover:text-[#FFC957] bg-[#061D35]/40 hover:bg-white/10 lg:bg-[#061D35] lg:hover:bg-[#082746] lg:border-[#F5B83D] lg:hover:border-[#FFC957] lg:text-white lg:hover:text-white active:scale-95 transition-all duration-200 motion-reduce:transition-none motion-reduce:active:scale-100 cursor-pointer group"
                >
                  <div className="w-5 h-5 rounded-full border border-current flex items-center justify-center shrink-0">
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                  </div>
                  <span>Watch Our Videos</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 flex flex-wrap items-center gap-4 sm:gap-7 border-t border-white/25 w-full text-xs sm:text-sm text-white font-semibold lg:[text-shadow:0_2px_10px_rgba(6,29,53,0.98),0_1px_3px_rgba(6,29,53,0.98)]">
                {trustIndicators.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#F5B83D] shrink-0 lg:drop-shadow-[0_1px_3px_rgba(6,29,53,0.95)]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column (5 cols): Subtle Compact 3D Book Accent on Desktop Only, Leaving Faces Clear */}
            <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-end min-h-[380px] pointer-events-none">
              <div className="w-56 h-56 xl:w-64 xl:h-64 relative opacity-85 translate-y-6">
                {isClient && !isCompactViewport && <SceneLoader className="w-full h-full" />}
              </div>
            </div>
          </div>
        </div>

        {/* 5. Unified Bottom Carousel Controls & Slide Indicators */}
        <div className="relative z-20 max-w-7xl mx-auto w-full pl-4 pr-[4.5rem] sm:pl-6 sm:pr-24 lg:pl-8 xl:pl-[4.75rem] min-[1420px]:pl-8 min-[1420px]:pr-8 pb-5 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-0.5 px-2 py-1 rounded-full bg-[#061D35]/55 lg:backdrop-blur-md border border-white/15">
            {slides.map((slide, idx) => {
              const isActive = idx === currentSlide;
              return (
                <button
                  key={slide.id}
                  onClick={() => goToSlide(idx, true)}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="min-w-6 min-h-6 h-6 px-0.5 flex items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${isActive
                      ? 'w-6 sm:w-7 bg-[#F5B83D]'
                      : 'w-2 bg-white/40 hover:bg-white/80'
                      }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setIsUserPaused((prev) => !prev)}
              aria-pressed={isUserPaused}
              aria-label={isUserPaused ? 'Resume automatic slide rotation' : 'Pause automatic slide rotation'}
              title={isUserPaused ? 'Resume automatic slide rotation' : 'Pause automatic slide rotation'}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/30 bg-[#061D35]/60 hover:bg-[#F5B83D] hover:border-[#F5B83D] text-white hover:text-[#061D35] lg:backdrop-blur-md flex items-center justify-center transition-all duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
            >
              {isUserPaused || isMotionReduced ? (
                <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current ml-0.5" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => prevSlide(true)}
              aria-label="Previous slide"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/30 bg-[#061D35]/60 hover:bg-[#F5B83D] hover:border-[#F5B83D] text-white hover:text-[#061D35] lg:backdrop-blur-md flex items-center justify-center transition-all duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => nextSlide(true)}
              aria-label="Next slide"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/30 bg-[#061D35]/60 hover:bg-[#F5B83D] hover:border-[#F5B83D] text-white hover:text-[#061D35] lg:backdrop-blur-md flex items-center justify-center transition-all duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Video Modal with Campus Video Details (lazy loaded on open) */}
      {isVideoModalOpen && (
        <VideoModal
          isOpen={isVideoModalOpen}
          onClose={() => setIsVideoModalOpen(false)}
        />
      )}
    </>
  );
}
