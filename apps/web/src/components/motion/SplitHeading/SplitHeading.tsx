'use client';

import { useRef } from 'react';

import { gsap, onIntroDone, SplitText, useMotion } from '@/lib/gsap';

import type { SplitHeadingProps } from './SplitHeading.interface';

export function SplitHeading({
  children,
  as: Tag = 'h2',
  trigger = 'scroll',
  className,
}: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useMotion(ref, () => {
    const heading = ref.current;
    if (!heading) return;

    let isReady = trigger === 'scroll';
    let tween: gsap.core.Tween | undefined;

    const split = SplitText.create(heading, {
      type: 'lines,words',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) => {
        tween = gsap.from(self.words, {
          yPercent: 100,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.03,
          paused: !isReady,
          scrollTrigger: trigger === 'scroll' ? { trigger: heading, start: 'top 88%' } : undefined,
        });
        return tween;
      },
    });

    const stopWaiting =
      trigger === 'load'
        ? onIntroDone(() => {
            isReady = true;
            tween?.play();
          })
        : undefined;

    return () => {
      stopWaiting?.();
      split.revert();
    };
  });

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
