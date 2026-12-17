'use client';

import { useRef } from 'react';

import { gsap, useMotion } from '@/lib/gsap';

import { REVEAL_DISTANCE, REVEAL_STAGGER, REVEAL_START } from './Reveal.constants';
import type { RevealProps } from './Reveal.interface';

export function Reveal({
  children,
  as: Tag = 'div',
  className,
  stagger = REVEAL_STAGGER,
  distance = REVEAL_DISTANCE,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useMotion(ref, () => {
    const root = ref.current;
    if (!root) return;
    gsap.from(root.children, {
      y: distance,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger,
      scrollTrigger: { trigger: root, start: REVEAL_START },
    });
  });

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      className={className}
    >
      {children}
    </Tag>
  );
}
