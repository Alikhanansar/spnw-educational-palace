import React from 'react';
import { cn } from '@/lib/utils';

export interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'full';
}

export default function PageContainer({
  children,
  size = 'lg',
  className,
  ...props
}: PageContainerProps) {
  const sizeClasses = {
    sm: 'max-w-4xl',
    md: 'max-w-6xl',
    lg: 'max-w-7xl',
    full: 'max-w-full',
  };

  return (
    <div
      className={cn(
        'page-container',
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
