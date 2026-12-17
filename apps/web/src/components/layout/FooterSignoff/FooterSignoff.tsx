'use client';

import { ArrowUp } from 'lucide-react';
import { useRef } from 'react';

import { buttonVariants, cn } from '@pundit/ui';

import { gsap, SplitText, useMotion } from '@/lib/gsap';

import { Magnetic } from '../../motion';

import type { FooterSignoffProps } from './FooterSignoff.interface';

export function FooterSignoff({ wordmark, backToTopLabel }: FooterSignoffProps) {
  const ref = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLParagraphElement>(null);

  useMotion(ref, () => {
    const element = wordmarkRef.current;
    if (!element) return;

    const split = SplitText.create(element, { type: 'chars', mask: 'chars' });
    gsap.from(split.chars, {
      yPercent: 100,
      ease: 'none',
      stagger: 0.04,
      scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom bottom', scrub: 0.5 },
    });
    return () => split.revert();
  });

  return (
    <div ref={ref} className="relative flex items-end justify-between gap-6 pb-4 pt-6">
      <p
        ref={wordmarkRef}
        aria-hidden="true"
        className="font-display text-ink-foreground/15 select-none whitespace-nowrap text-[clamp(2.25rem,9.5vw,8.5rem)] font-semibold uppercase leading-[0.85] tracking-tighter"
      >
        {wordmark}
      </p>
      <Magnetic className="mb-3 hidden shrink-0 sm:inline-flex">
        <button
          type="button"
          aria-label={backToTopLabel}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={cn(
            buttonVariants({ variant: 'light', size: 'icon' }),
            'size-14 rounded-full [&_svg]:size-5',
          )}
        >
          <ArrowUp />
        </button>
      </Magnetic>
    </div>
  );
}
