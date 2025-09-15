
'use client';
import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, type SpringOptions } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GooeyNavProps {
  items: { label: string }[];
  onTabChange?: (index: number) => void;
  className?: string;
}

const GooeyNav: React.FC<GooeyNavProps> = ({ items, onTabChange, className }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [rects, setRects] = useState<DOMRect[]>([]);
  const navRef = React.useRef<HTMLDivElement>(null);

  const springOptions: SpringOptions = {
    type: 'spring',
    stiffness: 400,
    damping: 30,
  };

  const x = useMotionValue(0);
  const width = useMotionValue(0);

  const springX = useSpring(x, springOptions);
  const springWidth = useSpring(width, springOptions);
  
  useEffect(() => {
    if (navRef.current) {
      const navRects = Array.from(navRef.current.children)
        .filter(child => child.tagName === 'BUTTON')
        .map(child => child.getBoundingClientRect());
      setRects(navRects);
    }
  }, [items]);

  useEffect(() => {
    if (rects.length > 0 && navRef.current) {
        const parentRect = navRef.current.getBoundingClientRect();
        const targetRect = rects[activeIndex];
        x.set(targetRect.left - parentRect.left);
        width.set(targetRect.width);
    }
  }, [activeIndex, rects, x, width]);

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index);
    if (rects[index] && navRef.current) {
        const parentRect = navRef.current.getBoundingClientRect();
        const targetRect = rects[index];
        x.set(targetRect.left - parentRect.left);
        width.set(targetRect.width);
    }
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    if (rects[activeIndex] && navRef.current) {
        const parentRect = navRef.current.getBoundingClientRect();
        const targetRect = rects[activeIndex];
        x.set(targetRect.left - parentRect.left);
        width.set(targetRect.width);
    }
  };

  const handleClick = (index: number) => {
    setActiveIndex(index);
    if (onTabChange) {
      onTabChange(index);
    }
  };

  return (
    <div
        ref={navRef}
        className={cn(
        "relative flex items-center p-1 bg-muted rounded-full border border-input",
        className
        )}
        onMouseLeave={handleMouseLeave}
        style={{ filter: `url(#gooey)` }}
    >
      {items.map((item, index) => (
        <button
          key={item.label}
          onMouseEnter={() => handleMouseEnter(index)}
          onClick={() => handleClick(index)}
          className={cn(
            "relative z-10 px-4 py-1.5 text-sm rounded-full transition-colors duration-300 focus:outline-none",
            activeIndex === index ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {item.label}
        </button>
      ))}
      <motion.div
        className="absolute z-0 h-[calc(100%-8px)] top-[4px] rounded-full bg-background shadow-sm"
        style={{
          left: springX,
          width: springWidth,
        }}
      />
      <svg width="0" height="0" className="absolute">
          <defs>
              <filter id="gooey">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
                  <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
                  <feComposite in="SourceGraphic" in2="goo" operator="atop" />
              </filter>
          </defs>
      </svg>
    </div>
  );
};

export default GooeyNav;
