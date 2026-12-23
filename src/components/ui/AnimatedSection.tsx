'use client';

import React from 'react';
import { m } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';

export interface AnimatedSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export default function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = 'up',
  ...props
}: AnimatedSectionProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.15, triggerOnce: true });

  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { opacity: 0, y: 24 };
      case 'down':
        return { opacity: 0, y: -24 };
      case 'left':
        return { opacity: 0, x: -24 };
      case 'right':
        return { opacity: 0, x: 24 };
      default:
        return { opacity: 0 };
    }
  };

  return (
    <div ref={ref} className={cn(className)} {...props}>
      <m.div
        initial={getInitialPosition()}
        animate={inView ? { opacity: 1, x: 0, y: 0 } : getInitialPosition()}
        transition={{ duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        {children}
      </m.div>
    </div>
  );
}
