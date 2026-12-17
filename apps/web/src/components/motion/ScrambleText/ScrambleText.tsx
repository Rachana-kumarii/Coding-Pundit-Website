'use client';

import { useRef } from 'react';

import { gsap, useMotion } from '@/lib/gsap';

import type { ScrambleTextProps } from './ScrambleText.interface';

export function ScrambleText({ children, className }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useMotion(ref, () => {
    gsap.to(ref.current, {
      duration: 0.8,
      ease: 'none',
      scrambleText: { text: children, chars: 'upperCase', revealDelay: 0.2, speed: 0.4 },
      scrollTrigger: { trigger: ref.current, start: 'top 90%' },
    });
  });

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}
