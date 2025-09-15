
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
  const animationFrameRef = useRef<number | null>(null);
  const elementRef = useRef<HTMLDivElement>(null);
  const hasAnimatedInView = useRef(false);

  const maxIterations = givenMaxIterations ?? text.length * 2;

  const getRevealOrder = useCallback((length: number, direction: DecryptedTextProps['revealDirection']) => {
    const indices = Array.from({ length }, (_, i) => i);
    if (direction === 'backward') {
      return indices.reverse();
    }
    if (direction === 'center') {
      let left = 0;
      let right = length - 1;
      const order = [];
      while (left <= right) {
        if (left === right) {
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
    return indices; // forward
  }, []);

  const scramble = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    let iterations = 0;
    const originalChars = text.split('');
    const newTextArr = text.split('').map(() => characters[Math.floor(Math.random() * characters.length)]);
    setDisplayText(newTextArr.join(''));
    const revealed = new Array(originalChars.length).fill(false);
    const revealOrder = getRevealOrder(originalChars.length, revealDirection);
    let lastFrameTime = performance.now();

    const animate = (currentTime: number) => {
        if (currentTime - lastFrameTime < speed) {
            animationFrameRef.current = requestAnimationFrame(animate);
            return;
        }

        lastFrameTime = currentTime;
        
        let allRevealed = true;
        let changed = false;

        const newText = originalChars.map((char, i) => {
            if (revealed[i]) return char;
            allRevealed = false;
            
            const revealIndexTarget = Math.floor(iterations / maxIterations * revealOrder.length);
            const shouldReveal = revealOrder.slice(0, revealIndexTarget).includes(i);
            
            if (shouldReveal) {
                revealed[i] = true;
                changed = true;
                return originalChars[i];
            } else {
                const randomChar = characters[Math.floor(Math.random() * characters.length)];
                if (newTextArr[i] !== randomChar) {
                    newTextArr[i] = randomChar;
                    changed = true;
                }
                return randomChar;
            }
        });

        if (changed) {
            setDisplayText(newText.join(''));
        }

        iterations++;
        
        if (allRevealed || iterations > maxIterations * 1.5) {
            setDisplayText(text);
            setIsAnimating(false);
            if(animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        } else {
            animationFrameRef.current = requestAnimationFrame(animate);
        }
    }
    animationFrameRef.current = requestAnimationFrame(animate);

  }, [text, speed, maxIterations, characters, revealDirection, isAnimating, getRevealOrder]);
  
  const reset = useCallback(() => {
    if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
    }
    setIsAnimating(false);
    setDisplayText(text);
  }, [text]);

  useEffect(() => {
    if (animateOn !== 'view') return;

    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting && !hasAnimatedInView.current && !isAnimating) {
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
          // eslint-disable-next-line react-hooks/exhaustive-deps
          observer.unobserve(elementRef.current);
      }
    }
  }, [scramble, animateOn, isAnimating]);

  useEffect(() => {
    return () => {
        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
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
