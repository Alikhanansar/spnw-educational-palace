'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface GeometricObjectsProps {
  className?: string;
  variant?: 'gold' | 'navy' | 'light';
}

export default function GeometricObjects({
  className = '',
  variant = 'gold',
}: GeometricObjectsProps) {
  const isGold = variant === 'gold';
  const isNavy = variant === 'navy';

  const borderColor = isGold
    ? 'border-[#F5B83D]/25'
    : isNavy
    ? 'border-[#082746]/20'
    : 'border-slate-300/40';

  const glowColor = isGold
    ? 'rgba(245, 184, 61, 0.15)'
    : isNavy
    ? 'rgba(8, 39, 70, 0.15)'
    : 'rgba(212, 155, 40, 0.08)';

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* 1. Floating Tilted Cube / Diamond */}
      <motion.div
        animate={{
          y: [-12, 12, -12],
          rotate: [0, 18, 0],
          rotateX: [0, 25, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={`absolute top-12 left-[8%] w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border ${borderColor} backdrop-blur-[2px] shadow-lg`}
        style={{
          boxShadow: `0 8px 32px ${glowColor}`,
          transformStyle: 'preserve-3d',
        }}
      />

      {/* 2. Floating Concentric Rings */}
      <motion.div
        animate={{
          y: [14, -14, 14],
          rotate: [0, -45, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-16 right-[10%] flex items-center justify-center"
      >
        <div
          className={`w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-dashed ${borderColor} flex items-center justify-center`}
        >
          <div
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border ${borderColor}`}
          />
        </div>
      </motion.div>

      {/* 3. Floating 3D Octahedron / Hexagon shape */}
      <motion.div
        animate={{
          y: [-8, 10, -8],
          rotate: [45, 90, 45],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={`hidden md:block absolute top-1/2 right-[5%] w-12 h-12 rounded-xl border ${borderColor} rotate-45 backdrop-blur-[1px]`}
      />

      {/* 4. Ambient Soft Luminous Glow Orb */}
      <div
        className="absolute -top-24 -left-24 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-40"
        style={{
          background: isGold
            ? 'radial-gradient(circle, rgba(245, 184, 61, 0.25) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(8, 39, 70, 0.3) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
