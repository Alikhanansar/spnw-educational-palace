import React from 'react';

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export default function PageTransition({
  children,
  className = '',
}: PageTransitionProps) {
  return (
    <div className={`flex-1 flex flex-col w-full ${className}`.trim()}>
      {children}
    </div>
  );
}
