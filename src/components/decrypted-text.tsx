
'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';

const defaultCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

interface DecryptedTextProps {
  text: string;
  speed?: number;
  maxIterations?: number;
  characters?: string;
  animateOn?: 'hover' | 'view';
  revealDirection?: 'forward' | 'backward' | 'center';
  className?: string;
  parentClassName?: string;
  encryptedClassName?: string;
}

const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  speed = 50,
  maxIterations: givenMaxIterations,
  characters = defaultCharacters,
  animateOn = 'hover',
  revealDirection = 'forward',
  className = '',
  parentClassName = '',
  encryptedClassName = '',
}) => {
  const [displayText, setDisplayText] = useState(text);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const elementRef = useRef<HTMLDivElement>(null);
  const hasAnimatedInView = useRef(false);

  const maxIterations = givenMaxIterations ?? text.length;

  const scramble = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);

    let iterations = 0;
    const originalChars = text.split('');
    const newTextArr = [...originalChars];
    const revealed = new Array(originalChars.length).fill(false);
    const revealOrder = getRevealOrder(originalChars.length, revealDirection);
    
    intervalRef.current = setInterval(() => {
      let changed = false;
      for (let i = 0; i < originalChars.length; i++) {
        if (revealed[i]) continue;
        
        const randomChar = characters[Math.floor(Math.random() * characters.length)];
        if (newTextArr[i] !== randomChar) {
          newTextArr[i] = randomChar;
          changed = true;
        }
      }

      if (changed) {
        setDisplayText(newTextArr.join(''));
      }

      if (iterations % Math.floor(maxIterations / revealOrder.length) === 0) {
        const indexToReveal = revealOrder[Math.floor(iterations / (maxIterations / revealOrder.length))];
        if (indexToReveal !== undefined) {
          newTextArr[indexToReveal] = originalChars[indexToReveal];
          revealed[indexToReveal] = true;
          setDisplayText(newTextArr.join(''));
        }
      }

      iterations++;

      if (iterations >= maxIterations) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setDisplayText(text);
        setIsAnimating(false);
      }
    }, speed);

  }, [text, speed, maxIterations, characters, revealDirection, isAnimating]);

  const getRevealOrder = (length: number, direction: DecryptedTextProps['revealDirection']) => {
    const indices = Array.from({ length }, (_, i) => i);
    if (direction === 'backward') {
      return indices.reverse();
    }
    if (direction === 'center') {
        let left = 0;
        let right = length - 1;
        const order = [];
        while(left <= right) {
            if(left === right) {
                order.push(left);
            } else {
                order.push(right);
                order.push(left);
            }
            left++;
            right--;
        }
        return order;
    }
    // forward
    return indices;
  };
  
  const reset = () => {
    if (intervalRef.current) {
        clearInterval(intervalRef.current);
    }
    setIsAnimating(false);
    setDisplayText(text);
  };

  useEffect(() => {
      if (animateOn !== 'view') return;

      const observer = new IntersectionObserver(
          ([entry]) => {
              if (entry.isIntersecting && !hasAnimatedInView.current) {
                  hasAnimatedInView.current = true;
                  scramble();
                  observer.unobserve(entry.target);
              }
          },
          { threshold: 0.5 }
      );
      if (elementRef.current) {
          observer.observe(elementRef.current);
      }
      return () => {
        if (elementRef.current) {
            observer.unobserve(elementRef.current);
        }
      }
  }, [scramble, animateOn]);

  useEffect(() => {
    return () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    }
  }, []);

  const handleMouseEnter = () => {
    if (animateOn === 'hover' && !isAnimating) {
        scramble();
    }
  };

  const handleMouseLeave = () => {
    if (animateOn === 'hover' && isAnimating) {
        reset();
    }
  };

  const isRevealed = displayText === text;

  return (
    <div
      ref={elementRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn("relative inline-block", parentClassName)}
    >
        <span className={cn(isRevealed ? className : encryptedClassName, 'transition-opacity duration-300')}>
            {displayText}
        </span>
    </div>
  );
};

export default DecryptedText;
