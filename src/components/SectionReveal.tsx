import React, { useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  revealFrom?: 'top' | 'bottom';
}

export function SectionReveal({ 
  children, 
  className,
  revealFrom = 'bottom'
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [clipPath, setClipPath] = useState(revealFrom === 'bottom' ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setClipPath('inset(0 0 0 0)');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Calculate clip based on intersection ratio
            const ratio = Math.min(entry.intersectionRatio * 2, 1);
            const percentage = (1 - ratio) * 100;
            
            if (revealFrom === 'bottom') {
              setClipPath(`inset(${percentage}% 0 0 0)`);
            } else {
              setClipPath(`inset(0 0 ${percentage}% 0)`);
            }
          }
        });
      },
      {
        threshold: Array.from({ length: 100 }, (_, i) => i / 100),
        rootMargin: '-5% 0px -5% 0px',
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [revealFrom]);

  return (
    <div
      ref={ref}
      className={cn('transition-[clip-path] duration-300 ease-out', className)}
      style={{ clipPath }}
    >
      {children}
    </div>
  );
}
