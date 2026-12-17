'use client';

import { useRef } from 'react';

import { cn } from '@pundit/ui';

import { gsap, POINTER_MOTION_QUERY, useMotion } from '@/lib/gsap';

import type { MagneticProps } from './Magnetic.interface';

export function Magnetic({ children, strength = 0.12, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(
    ref,
    () => {
      const element = ref.current;
      if (!element) return;

      const toX = gsap.quickTo(element, 'x', { duration: 0.9, ease: 'power3.out' });
      const toY = gsap.quickTo(element, 'y', { duration: 0.9, ease: 'power3.out' });

      const onMove = (event: PointerEvent) => {
        const bounds = element.getBoundingClientRect();
        toX((event.clientX - bounds.left - bounds.width / 2) * strength);
        toY((event.clientY - bounds.top - bounds.height / 2) * strength);
      };
      const onLeave = () => {
        toX(0);
        toY(0);
      };

      element.addEventListener('pointermove', onMove);
      element.addEventListener('pointerleave', onLeave);
      return () => {
        element.removeEventListener('pointermove', onMove);
        element.removeEventListener('pointerleave', onLeave);
      };
    },
    POINTER_MOTION_QUERY,
  );

  return (
    <div ref={ref} className={cn('inline-flex', className)}>
      {children}
    </div>
  );
}
