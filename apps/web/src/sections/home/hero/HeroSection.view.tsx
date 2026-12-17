'use client';

import { ArrowRight, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

import { buttonVariants, cn } from '@pundit/ui';

import { ContentColumn, DotField, Magnetic, Marquee } from '@/components';
import { gsap, onIntroDone, SplitText, useMotion } from '@/lib/gsap';

import {
  HERO_BADGE,
  HERO_CHIPS,
  HERO_CODE_INDENT_REM,
  HERO_CODE_LINES,
  HERO_CODE_TONE_CLASSES,
  HERO_MARQUEE_WORDS,
  HERO_PHOTO_DATE_FORMAT,
  HERO_PRIMARY_CTA,
  HERO_SECONDARY_CTA,
  HERO_TERMINAL_FILE,
  HERO_TYPING_SECONDS_PER_CHARACTER,
} from './HeroSection.constants';
import type { HeroViewProps } from './HeroSection.interface';

export function HeroView({ name, tagline, description, photo }: HeroViewProps) {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (contextSafe) => {
    let split: SplitText | undefined;

    gsap.to('[data-hero-blob]', {
      x: 'random(-40, 40)',
      y: 'random(-24, 24)',
      duration: 'random(10, 14)',
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      repeatRefresh: true,
    });

    gsap.to('[data-hero-content]', {
      yPercent: 6,
      opacity: 0.5,
      ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
    });

    const stopWaiting = onIntroDone(
      contextSafe(() => {
        split = SplitText.create('[data-hero-name]', { type: 'words,chars', mask: 'chars' });
        const tokens = gsap.utils.toArray<HTMLElement>('[data-hero-token]');
        const texts = tokens.map((token) => token.textContent ?? '');
        const timeline = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 } });

        gsap.set('[data-hero-intro]', { autoAlpha: 1 });
        timeline
          .set(tokens, { text: '' }, 0)
          .from(split.chars, { yPercent: 100, stagger: 0.025 }, 0)
          .from('[data-hero-tagline]', { yPercent: 100 }, 0.2)
          .from('[data-hero-fade]', { y: 16, autoAlpha: 0, stagger: 0.08 }, 0.35)
          .from('[data-hero-terminal]', { y: 32, autoAlpha: 0, duration: 1.1 }, 0.4)
          .from('[data-hero-photo]', { y: 24, autoAlpha: 0, rotation: 2, duration: 1.1 }, 0.55)
          .from('[data-hero-chip]', { y: 8, autoAlpha: 0, stagger: 0.12, duration: 0.7 }, 0.9)
          .from('[data-hero-marquee]', { autoAlpha: 0, duration: 1.2 }, 0.8);

        tokens.forEach((token, index) => {
          const text = texts[index] ?? '';
          timeline.to(
            token,
            { text, duration: text.length * HERO_TYPING_SECONDS_PER_CHARACTER, ease: 'none' },
            index === 0 ? 1 : '>',
          );
        });

        gsap.to('[data-hero-chip]', {
          y: -5,
          duration: 'random(3.5, 4.5)',
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          stagger: 0.6,
          delay: 1.6,
        });
      }),
    );

    return () => {
      stopWaiting();
      split?.revert();
    };
  });

  return (
    <section ref={ref} className="relative isolate -mt-20 overflow-hidden pt-20">
      <DotField className="-z-10 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_35%,black,transparent)]" />
      <div
        data-hero-blob
        className="bg-primary/20 pointer-events-none absolute -top-48 left-[10%] -z-10 size-[40rem] rounded-full blur-3xl"
      />
      <div
        data-hero-blob
        className="bg-gold/25 pointer-events-none absolute -right-32 top-56 -z-10 size-[28rem] rounded-full blur-3xl"
      />
      <div className="grain pointer-events-none absolute inset-0 -z-10" />

      <ContentColumn
        data-hero-content
        className="grid min-h-[calc(100svh-11rem)] items-center gap-16 pb-16 pt-12 lg:grid-cols-[1.2fr_1fr] lg:pt-20"
      >
        <div>
          <p
            data-hero-intro
            data-hero-fade
            className="border-border bg-card/70 text-muted-foreground inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium shadow-sm backdrop-blur"
          >
            <Sparkles className="text-primary size-3.5" />
            {HERO_BADGE}
          </p>

          <h1
            data-hero-intro
            className="text-foreground mt-8 text-6xl font-semibold leading-[0.95] tracking-tighter sm:text-7xl lg:text-[5.25rem]"
          >
            <span data-hero-name className="block">
              {name}
            </span>
            <span className="block overflow-hidden pb-2">
              <span
                data-hero-tagline
                className="text-shimmer motion-safe:animate-shimmer block pb-1 motion-safe:[animation-duration:14s]"
              >
                {tagline}
              </span>
            </span>
          </h1>

          <p
            data-hero-intro
            data-hero-fade
            className="text-muted-foreground mt-7 max-w-xl text-pretty text-lg leading-8"
          >
            {description}
          </p>

          <div data-hero-intro data-hero-fade className="mt-10 flex flex-wrap gap-3">
            <Magnetic>
              <Link
                href="/signup"
                className={cn(buttonVariants({ size: 'lg' }), 'group rounded-full px-7')}
              >
                {HERO_PRIMARY_CTA}
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/events"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'bg-card/60 rounded-full px-7 backdrop-blur',
                )}
              >
                {HERO_SECONDARY_CTA}
              </Link>
            </Magnetic>
          </div>
        </div>

        <div className="relative">
          {photo && (
            <figure
              data-hero-intro
              data-hero-photo
              className="bg-card absolute -right-4 -top-28 hidden w-56 rotate-[7deg] rounded-2xl p-2 pb-3 shadow-2xl ring-1 ring-black/5 transition-[rotate] duration-700 hover:rotate-[4deg] sm:block xl:-right-10"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src={photo.imageUrl}
                  alt={photo.title}
                  fill
                  sizes="224px"
                  loading="eager"
                  className="object-cover object-[center_70%]"
                />
              </div>
              <figcaption className="mt-2.5 px-1.5">
                <p className="text-foreground truncate text-xs font-medium">{photo.title}</p>
                <p className="text-muted-foreground font-mono text-[0.65rem] uppercase tracking-wider">
                  {new Date(photo.takenOn).toLocaleDateString('en-IN', HERO_PHOTO_DATE_FORMAT)}
                </p>
              </figcaption>
            </figure>
          )}
          <div data-hero-intro data-hero-terminal className="relative">
            <div className="from-primary/40 to-gold/30 absolute -inset-1 rounded-[1.8rem] bg-gradient-to-br blur-2xl" />
            <div className="bg-ink relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/10">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                <span className="size-3 rounded-full bg-[#ff5f57]/80" />
                <span className="size-3 rounded-full bg-[#febc2e]/80" />
                <span className="size-3 rounded-full bg-[#28c840]/80" />
                <span className="text-ink-foreground/40 ml-3 font-mono text-xs">
                  {HERO_TERMINAL_FILE}
                </span>
              </div>
              <pre className="overflow-x-auto p-6 font-mono text-sm leading-7 sm:p-8">
                {HERO_CODE_LINES.map((line, lineIndex) => (
                  <div key={line.id} className="flex">
                    <span className="text-ink-foreground/25 w-8 shrink-0 select-none tabular-nums">
                      {lineIndex + 1}
                    </span>
                    <span style={{ paddingLeft: `${line.indent * HERO_CODE_INDENT_REM}rem` }}>
                      {line.tokens.map((token) => (
                        <span
                          key={token.text}
                          data-hero-token
                          className={HERO_CODE_TONE_CLASSES[token.tone]}
                        >
                          {token.text}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
                <span className="bg-primary ml-8 mt-1 inline-block h-5 w-2 motion-safe:animate-pulse" />
              </pre>
            </div>

            {HERO_CHIPS.map((chip) => (
              <span
                key={chip.id}
                data-hero-chip
                aria-hidden="true"
                className={cn(
                  'border-border bg-card/85 text-foreground absolute hidden rounded-full border px-4 py-2 font-mono text-xs shadow-xl backdrop-blur sm:block',
                  chip.position,
                )}
              >
                {chip.label}
              </span>
            ))}
          </div>
        </div>
      </ContentColumn>

      <div
        data-hero-intro
        data-hero-marquee
        className="border-border bg-card/50 border-y py-5 backdrop-blur"
      >
        <Marquee pixelsPerSecond={24}>
          {HERO_MARQUEE_WORDS.map((word) => (
            <p
              key={word}
              className="font-display odd:text-foreground flex shrink-0 items-center gap-10 pr-10 text-4xl font-semibold tracking-tight text-transparent [-webkit-text-stroke:1px_var(--color-foreground)] odd:[-webkit-text-stroke:0] sm:text-5xl"
            >
              {word}
              <span aria-hidden="true" className="text-primary text-2xl [-webkit-text-stroke:0]">
                ✦
              </span>
            </p>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
