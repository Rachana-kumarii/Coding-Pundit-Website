'use client';

import { useRef } from 'react';

import { gsap, POINTER_MOTION_QUERY, useMotion } from '@/lib/gsap';

import type { TiltProps } from './Tilt.interface';

export function Tilt({ children, maxDegrees = 2.5, className }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(
    ref,
    () => {
      const element = ref.current;
      if (!element) return;

      gsap.set(element, { transformPerspective: 1000 });
      const toRotateX = gsap.quickTo(element, 'rotationX', { duration: 1, ease: 'power3.out' });
      const toRotateY = gsap.quickTo(element, 'rotationY', { duration: 1, ease: 'power3.out' });

      const onMove = (event: PointerEvent) => {
        const bounds = element.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        toRotateX(-y * maxDegrees * 2);
        toRotateY(x * maxDegrees * 2);
      };
      const onLeave = () => {
        toRotateX(0);
        toRotateY(0);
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
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
