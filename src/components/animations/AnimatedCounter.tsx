'use client';

import React, { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  duration?: number;
  className?: string;
}

export default function AnimatedCounter({
  value,
  duration = 1800,
  className = '',
}: AnimatedCounterProps) {
  // Extract numerical part and suffix (e.g., "500+" -> num 500, suffix "+")
  const numericMatch = value.match(/\d+/);
  const targetNumber = numericMatch ? parseInt(numericMatch[0], 10) : 0;
  const suffix = value.replace(/\d+/, '');

  // Render the final verified value on SSR and initial paint so JS failure,
  // missing IntersectionObserver, or reduced motion always displays real data.
  const [displayValue, setDisplayValue] = useState(targetNumber);
  const hasAnimatedRef = useRef(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el || targetNumber <= 0 || hasAnimatedRef.current) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      prefersReducedMotion ||
      typeof IntersectionObserver === 'undefined' ||
      typeof requestAnimationFrame === 'undefined'
    ) {
      return;
    }

    let rafId: number | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          observer.disconnect();

          let startTime: number | null = null;
          setDisplayValue(0);

          const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            // Ease-out cubic
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            const currentNum = Math.floor(easeOutProgress * targetNumber);

            setDisplayValue(currentNum);

            if (progress < 1) {
              rafId = requestAnimationFrame(step);
            } else {
              setDisplayValue(targetNumber);
            }
          };

          rafId = requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [targetNumber, duration]);

  return (
    <span ref={elementRef} className={`inline-block tabular-nums ${className}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {displayValue}
        {suffix}
      </span>
    </span>
  );
}
