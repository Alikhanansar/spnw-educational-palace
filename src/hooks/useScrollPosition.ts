'use client';

import { useState, useEffect } from 'react';

export function useScrollPosition(
  threshold: number | (() => number) = 400
): { scrollY: number; isScrolled: boolean } {
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const getThreshold = () =>
      typeof threshold === 'function' ? threshold() : threshold;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const nextScrolled = currentScrollY > getThreshold();
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      setScrollY((prev) => (nextScrolled !== (prev > getThreshold()) ? currentScrollY : prev));
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [threshold]);

  return { scrollY, isScrolled };
}
