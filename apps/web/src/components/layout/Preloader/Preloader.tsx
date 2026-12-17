'use client';

import { useRef } from 'react';

import { siteConfig } from '@/config';
import { gsap, INTRO_DONE_EVENT, useGSAP } from '@/lib/gsap';

import { LogoMark } from '../LogoMark';

import { PRELOADER_LINES, PRELOADER_STORAGE_KEY } from './Preloader.constants';

export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const root = document.documentElement;
      if (root.dataset.intro !== 'pending') return;

      const finish = () => {
        if (root.dataset.intro !== 'pending') return;
        sessionStorage.setItem(PRELOADER_STORAGE_KEY, '1');
        root.dataset.intro = 'hero';
        window.dispatchEvent(new Event(INTRO_DONE_EVENT));
      };
      const progress = { value: 0 };

      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .to(countRef.current, { autoAlpha: 1, duration: 0.3 }, 0)
        .to(
          progress,
          {
            value: 100,
            duration: 1.2,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = String(Math.round(progress.value)).padStart(3, '0');
              }
            },
          },
          0,
        )
        .fromTo(
          '[data-preloader-bar]',
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: 'power2.inOut' },
          0,
        )
        .add(finish, '+=0.1')
        .to(
          ref.current,
          { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut' },
          '<',
        );
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      data-preloader
      aria-hidden="true"
      className="bg-background fixed inset-0 z-[100] flex-col justify-between overflow-hidden p-6 [clip-path:inset(0%_0%_0%_0%)] sm:p-10"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="bg-primary/15 pointer-events-none absolute left-1/2 top-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />

      <div className="text-muted-foreground relative flex flex-col gap-1.5 font-mono text-xs sm:text-sm">
        {PRELOADER_LINES.map((line) => (
          <p
            key={line.id}
            className="motion-safe:animate-fade-up"
            style={{ animationDelay: `${line.delayMs}ms` }}
          >
            {line.text}
          </p>
        ))}
      </div>

      <div className="relative flex items-center justify-center overflow-hidden py-3">
        <div className="motion-safe:animate-fade-up flex flex-col items-center [animation-delay:150ms]">
          <LogoMark className="h-24 w-auto sm:h-32" />
          <p className="font-display text-brand-ink mt-6 text-3xl font-semibold uppercase tracking-[0.08em] sm:text-5xl">
            {siteConfig.name}
          </p>
          <p className="text-brand mt-3 font-mono text-xs uppercase tracking-[0.5em] sm:text-sm">
            {siteConfig.motto}
          </p>
        </div>
      </div>

      <div className="relative flex flex-col gap-4">
        <div className="flex items-end justify-between gap-6">
          <p className="text-muted-foreground max-w-[14rem] text-xs sm:text-sm">
            {siteConfig.institute}
          </p>
          <span
            ref={countRef}
            className="font-display text-foreground text-6xl font-semibold tabular-nums tracking-tighter opacity-0 sm:text-8xl"
          >
            000
          </span>
        </div>
        <div
          data-preloader-bar
          className="from-primary to-gold h-px origin-left scale-x-0 bg-gradient-to-r"
        />
      </div>
    </div>
  );
}
