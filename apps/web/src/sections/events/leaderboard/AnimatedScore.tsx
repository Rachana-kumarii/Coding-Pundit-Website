'use client';

import { useRef } from 'react';

import { gsap, useMotion } from '@/lib/gsap';

import type { AnimatedScoreProps } from './LeaderboardSection.interface';

export function AnimatedScore({ score }: AnimatedScoreProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useMotion(ref, () => {
    const element = ref.current;
    if (!element) return;

    const counter = { value: 0 };

    const tween = gsap.to(counter, {
      value: score,
      duration: 0.75,
      ease: 'power2.out',
      onUpdate: () => {
        element.textContent = Math.round(counter.value).toLocaleString('en-IN');
      },
    });

    return () => {
      tween.kill();
      element.textContent = score.toLocaleString('en-IN');
    };
  });

  return <span ref={ref}>{score.toLocaleString('en-IN')}</span>;
}
