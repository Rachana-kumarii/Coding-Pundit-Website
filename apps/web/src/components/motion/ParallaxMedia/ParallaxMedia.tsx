'use client';

import { useRef } from 'react';

import { cn } from '@pundit/ui';

import { gsap, useMotion } from '@/lib/gsap';

import type { ParallaxMediaProps } from './ParallaxMedia.interface';

export function ParallaxMedia({ media, children, className }: ParallaxMediaProps) {
  const ref = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useMotion(ref, () => {
    const frame = ref.current;
    const layer = mediaRef.current;
    if (!frame || !layer) return;

    gsap.fromTo(
      frame,
      { clipPath: 'inset(5% 4% 5% 4% round 1.75rem)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 1.25rem)',
        ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top 95%', end: 'top 35%', scrub: 0.6 },
      },
    );
    gsap.fromTo(
      layer,
      { scale: 1.12, yPercent: -3 },
      {
        scale: 1.02,
        yPercent: 3,
        ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });

  return (
    <figure ref={ref} className={cn('rounded-card relative overflow-hidden', className)}>
      <div ref={mediaRef} className="absolute inset-0">
        {media}
      </div>
      {children}
    </figure>
  );
}
