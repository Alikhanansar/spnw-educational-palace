'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  GraduationCap,
  BookOpen,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react';
import dynamic from 'next/dynamic';
import { headerNavItems } from '@/data/navigation';
import MobileMenu from './MobileMenu';
import { setMobileMenuOpenState } from '@/hooks/useMobileMenuOpen';

const EnrollmentModal = dynamic(() => import('@/components/EnrollmentModal'), {
  ssr: false,
});

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [drawerTopOffset, setDrawerTopOffset] = useState<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const measureHeaderBottom = useCallback(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    const bottom = Math.ceil(navEl.getBoundingClientRect().bottom);
    setDrawerTopOffset(Math.max(0, bottom));
  }, []);

  // Monitor scroll for refined sticky header styling
  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 15;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Broadcast mobile menu open state for floating widgets and clear on unmount
  useEffect(() => {
    setMobileMenuOpenState(isOpen);
    return () => {
      setMobileMenuOpenState(false);
    };
  }, [isOpen]);

  // Keep drawer anchored directly beneath the active responsive header height
  useEffect(() => {
    if (!isOpen) return;

    measureHeaderBottom();
    const rafId = window.requestAnimationFrame(measureHeaderBottom);
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
        return;
      }
      measureHeaderBottom();
    };

    let resizeObserver: ResizeObserver | null = null;
    const navEl = navRef.current;
    if (typeof ResizeObserver !== 'undefined' && navEl) {
      resizeObserver = new ResizeObserver(measureHeaderBottom);
      resizeObserver.observe(navEl);
    }

    navEl?.addEventListener('transitionend', measureHeaderBottom);
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', measureHeaderBottom, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      navEl?.removeEventListener('transitionend', measureHeaderBottom);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', measureHeaderBottom);
    };
  }, [isOpen, isScrolled, measureHeaderBottom]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#F5B83D] focus:text-[#061D35] focus:font-bold focus:text-xs focus:shadow-lg"
      >
        Skip to main content
      </a>
      <header ref={headerRef} className="sticky top-0 z-50 w-full transition-all duration-300">
        <nav
          ref={navRef}
          className={`w-full transition-all duration-300 ${isScrolled
            ? 'bg-[#061D35]/98 backdrop-blur-md shadow-2xl py-3 lg:py-3.5 border-b border-[#082746]'
            : 'bg-[#061D35] py-4 lg:py-[21px] border-b border-[#082746]/70'
            }`}
          aria-label="Main Navigation"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 xl:px-8 flex items-center justify-between gap-2">
            {/* SPNW Educational Palace Logo & Tagline */}
            <Link
              href="/"
              inert={isOpen}
              className="flex items-center gap-2 min-[360px]:gap-2.5 sm:gap-3 min-w-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] rounded-lg"
            >
              {/* SPNW Brand Logo Image */}
              <div className="relative flex items-center justify-center w-10 h-10 min-[360px]:w-12 min-[360px]:h-12 sm:w-14 sm:h-14 lg:w-[58px] lg:h-[58px] rounded-xl bg-white/10 p-0.5 border border-[#F5B83D]/60 shadow-md group-hover:border-[#F5B83D] transition-all duration-300 overflow-hidden shrink-0">
                <Image
                  src="/images/home/navbar-logo.webp"
                  alt="SPNW Educational Palace Logo"
                  width={58}
                  height={58}
                  unoptimized
                  className="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300 motion-reduce:transition-none"
                />
              </div>

              {/* Institute Name & Tagline */}
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1 min-[360px]:gap-1.5 leading-none">
                  <span className="font-serif text-[15px] min-[360px]:text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-[#FFC957] transition-colors shrink-0">
                    SPNW
                  </span>
                  <span className="font-serif text-[9.5px] min-[360px]:text-[11.5px] sm:text-sm font-semibold tracking-[0.015em] min-[360px]:tracking-wider uppercase text-[#F5B83D] whitespace-nowrap">
                    EDUCATIONAL PALACE
                  </span>
                </div>
                <span className="text-[9.5px] min-[360px]:text-[10px] sm:text-[11px] font-medium tracking-wider text-slate-300 mt-1 whitespace-nowrap">
                  Learn • Grow • Succeed
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-0.5 xl:gap-2">
              {headerNavItems.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`group relative whitespace-nowrap px-2 py-2 text-[13px] xl:text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] rounded-lg xl:px-3.5 ${isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <span className="flex items-center gap-1.5">
                      {item.label}
                      {item.badge && (
                        <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-[#F5B83D] text-[#061D35]">
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <span
                      className={`absolute bottom-0.5 inset-x-2.5 xl:inset-x-3.5 h-0.5 rounded-full transition-all duration-200 ${isActive
                        ? 'bg-[#F5B83D] opacity-100 shadow-sm shadow-[#F5B83D]/60'
                        : 'bg-[#F5B83D]/70 opacity-0 group-hover:opacity-60'
                        }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Desktop Right Gold "Enroll Now" Button */}
            <div
              inert={isOpen}
              className="hidden sm:flex items-center gap-3 shrink-0"
            >
              <button
                type="button"
                onClick={() => setIsEnrollModalOpen(true)}
                className="inline-flex items-center gap-2 whitespace-nowrap px-4 lg:px-3.5 xl:px-5 py-2.5 rounded-full text-xs lg:text-[13px] xl:text-sm font-semibold tracking-wide bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] active:scale-95 shadow-md shadow-[#F5B83D]/25 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F5B83D]"
              >
                <span>Inquire Now</span>
                <ArrowRight className="w-4 h-4 text-[#061D35]" />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 lg:hidden shrink-0">
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => {
                  const nextOpen = !isOpen;
                  if (nextOpen) measureHeaderBottom();
                  setIsOpen(nextOpen);
                }}
                className="w-11 h-11 flex items-center justify-center rounded-lg text-slate-200 hover:text-white hover:bg-[#082746] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] cursor-pointer"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
              >
                {isOpen ? <X className="w-6 h-6 text-[#F5B83D]" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Overlay & Drawer */}
        <MobileMenu
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          items={headerNavItems}
          pathname={pathname}
          onOpenEnroll={() => setIsEnrollModalOpen(true)}
          topOffset={drawerTopOffset}
          headerRef={headerRef}
          returnFocusRef={menuButtonRef}
        />
      </header>

      {/* Global Enrollment Modal (lazy loaded when opened) */}
      {isEnrollModalOpen && (
        <EnrollmentModal
          isOpen={isEnrollModalOpen}
          onClose={() => setIsEnrollModalOpen(false)}
        />
      )}
    </>
  );
}
