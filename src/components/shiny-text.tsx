
'use client';

import { cn } from '@/lib/utils';
import React, { FC, ReactNode } from 'react';
import './ShinyText.css';

interface ShinyTextProps {
  children: ReactNode;
  className?: string;
  shimmerWidth?: number;
}

const ShinyText: FC<ShinyTextProps> = ({
  children,
  className,
}) => {
  return (
    <p
      className={cn(
        'shiny-text',
        'mx-auto max-w-md text-neutral-600/70 dark:text-neutral-400/70',
        className
      )}
    >
      {children}
    </p>
  );
};

export default ShinyText;
