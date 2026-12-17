import { Check } from 'lucide-react';

import { ContentColumn, ProgressLine, Reveal, SectionHeader } from '@/components';

import {
  CLUB_HIGHLIGHTS,
  CLUB_HIGHLIGHTS_DESCRIPTION,
  CLUB_HIGHLIGHTS_EYEBROW,
  CLUB_HIGHLIGHTS_TITLE,
} from './ClubHighlightsSection.constants';

export function ClubHighlightsSection() {
  return (
    <section className="bg-ink text-ink-foreground relative isolate overflow-hidden py-24 sm:py-32">
      <div className="bg-primary/25 pointer-events-none absolute -left-40 top-20 -z-10 size-[32rem] rounded-full blur-3xl" />
      <div className="bg-gold/10 pointer-events-none absolute -right-40 bottom-0 -z-10 size-[28rem] rounded-full blur-3xl" />
      <div className="grain pointer-events-none absolute inset-0 -z-10" />

      <ContentColumn className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            tone="inverted"
            eyebrow={CLUB_HIGHLIGHTS_EYEBROW}
            title={CLUB_HIGHLIGHTS_TITLE}
            description={CLUB_HIGHLIGHTS_DESCRIPTION}
          />
        </div>

        <ol className="relative flex flex-col gap-6 pl-8 sm:pl-12">
          <ProgressLine className="bottom-6 left-0 top-6" />
          {CLUB_HIGHLIGHTS.map(({ title, icon: Icon, items }, index) => (
            <li
              key={title}
              className="rounded-card hover:border-primary/60 group relative border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-colors duration-500 sm:p-9"
            >
              <span className="bg-ink border-primary absolute -left-8 top-10 size-3 -translate-x-1/2 rounded-full border-2 sm:-left-12" />
              <div className="flex items-center justify-between">
                <div className="bg-primary text-primary-foreground flex size-12 items-center justify-center rounded-2xl">
                  <Icon className="size-5" />
                </div>
                <span className="font-display text-ink-foreground/15 text-5xl font-semibold tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{title}</h3>
              <Reveal
                as="ul"
                stagger={0.07}
                distance={14}
                className="mt-6 grid gap-3 sm:grid-cols-2"
              >
                {items.map((item) => (
                  <li key={item} className="text-ink-foreground/70 flex items-center gap-3 text-sm">
                    <span className="bg-primary/20 text-gold flex size-6 shrink-0 items-center justify-center rounded-full">
                      <Check className="size-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </Reveal>
            </li>
          ))}
        </ol>
      </ContentColumn>
    </section>
  );
}
