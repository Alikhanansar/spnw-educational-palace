'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import SceneFallback from './SceneFallback';

const Hero3DScene = dynamic(() => import('./Hero3DScene'), {
  ssr: false,
  loading: () => <SceneFallback />,
});

export default function SceneLoader({ className = '' }: { className?: string }) {
  return <Hero3DScene className={className} />;
}

