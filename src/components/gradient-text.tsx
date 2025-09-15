
'use client';

import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors: string[];
  animationSpeed?: number;
}

const GradientText: React.FC<GradientTextProps> = ({
  children,
  className,
  colors,
  animationSpeed = 10,
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const gradientStyle = {
    background: `linear-gradient(90deg, ${colors.join(', ')})`,
    backgroundSize: '200% 200%',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    animation: `gradient-animation ${animationSpeed}s ease infinite`,
  };
  
  const keyframes = `
    @keyframes gradient-animation {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
  `;

  if (!isMounted) {
    // Render plain text on the server to avoid hydration mismatch
    return <span className={className}>{children}</span>;
  }

  return (
    <>
      <style>{keyframes}</style>
      <span className={cn('inline-block', className)} style={gradientStyle}>
        {children}
      </span>
    </>
  );
};

export default GradientText;
