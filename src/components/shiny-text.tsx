
'use client';

import { cn } from '@/lib/utils';
import React,
{
  CSSProperties,
  FC,
  ReactNode,
} from 'react';

interface ShinyTextProps {
  children: ReactNode;
  className?: string;
  shimmerWidth?: number;
}

const ShinyText: FC<ShinyTextProps> = ({
  children,
  className,
  shimmerWidth = 100,
}) => {
  return (
    <p
      style={
        {
          '--shimmer-width': `${shimmerWidth}px`,
        } as CSSProperties
      }
      className={cn(
        'mx-auto max-w-md text-neutral-600/70',
        'animate-shimmer bg-clip-text bg-no-repeat [background-position:0_0] [background-size:var(--shimmer-width)_100%]',
        'bg-gradient-to-r from-transparent via-black/80 via-50% to-transparent',
        'dark:via-white/80',
        className
      )}
    >
      {children}
    </p>
  );
};

export default ShinyText;
