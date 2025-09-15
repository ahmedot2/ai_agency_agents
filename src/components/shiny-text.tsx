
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
      className={cn(
        'mx-auto max-w-md text-neutral-600/70',
        'animate-shimmer bg-clip-text bg-no-repeat [background-position:0_0] [background-size:var(--shimmer-width)_100%] [transition:background-position_1s_cubic-bezier(.6,.6,0,1)_infinite]',
        'bg-gradient-to-r from-neutral-600/70 via-white to-neutral-600/70',
        className
      )}
      style={
        {
          '--shimmer-width': `${shimmerWidth}px`,
        } as CSSProperties
      }
    >
      {children}
    </p>
  );
};

export default ShinyText;
