'use client';

import { useRef } from 'react';

import { cn } from '@pundit/ui';

import { gsap, useMotion } from '@/lib/gsap';

import type { ProgressLineProps } from './ProgressLine.interface';

export function ProgressLine({ className }: ProgressLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useMotion(ref, () => {
    const fill = fillRef.current;
    const scope = ref.current?.parentElement;
    if (!fill || !scope) return;

    gsap.fromTo(
      fill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: scope, start: 'top 70%', end: 'bottom 70%', scrub: 0.4 },
      },
    );
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('pointer-events-none absolute w-px overflow-hidden', className)}
    >
      <div className="bg-border absolute inset-0 opacity-60" />
      <div
        ref={fillRef}
        className="from-primary via-primary to-gold absolute inset-0 origin-top bg-gradient-to-b"
      />
    </div>
  );
}
