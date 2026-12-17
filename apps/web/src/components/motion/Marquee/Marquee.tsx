'use client';

import { useRef } from 'react';

import { cn } from '@pundit/ui';

import { gsap, useMotion } from '@/lib/gsap';

import type { MarqueeProps } from './Marquee.interface';

export function Marquee({ children, pixelsPerSecond = 32, className }: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useMotion(ref, () => {
    const root = ref.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const loop = gsap.to(track, {
      xPercent: -50,
      ease: 'none',
      repeat: -1,
      duration: track.scrollWidth / 2 / pixelsPerSecond,
    });
    const slowDown = () => gsap.to(loop, { timeScale: 0.25, duration: 0.8 });
    const speedUp = () => gsap.to(loop, { timeScale: 1, duration: 0.8 });

    root.addEventListener('pointerenter', slowDown);
    root.addEventListener('pointerleave', speedUp);
    root.addEventListener('focusin', slowDown);
    root.addEventListener('focusout', speedUp);
    return () => {
      root.removeEventListener('pointerenter', slowDown);
      root.removeEventListener('pointerleave', speedUp);
      root.removeEventListener('focusin', slowDown);
      root.removeEventListener('focusout', speedUp);
    };
  });

  return (
    <div
      ref={ref}
      className={cn(
        'overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto',
        className,
      )}
    >
      <div ref={trackRef} className="flex w-max">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
