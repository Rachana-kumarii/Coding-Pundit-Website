import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, cn } from '@pundit/ui';

import { ContentColumn } from '@/components';

import {
  JOIN_DESCRIPTION,
  JOIN_EYEBROW,
  JOIN_PRIMARY_CTA,
  JOIN_SECONDARY_CTA,
  JOIN_TITLE,
  JOIN_TITLE_ACCENT,
} from './JoinSection.constants';

export function JoinSection() {
  return (
    <section className="py-24 sm:py-28">
      <ContentColumn>
        <div className="reveal bg-ink text-ink-foreground relative isolate overflow-hidden rounded-[2rem] px-8 py-16 text-center shadow-2xl sm:px-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="bg-primary/50 absolute -top-40 left-1/2 -z-10 size-[32rem] -translate-x-1/2 rounded-full blur-3xl" />

          <p className="text-gold font-mono text-xs uppercase tracking-[0.2em]">{JOIN_EYEBROW}</p>
          <h2 className="mx-auto mt-5 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            {JOIN_TITLE}
            <span className="text-ink-foreground/60 block">{JOIN_TITLE_ACCENT}</span>
          </h2>
          <p className="text-ink-foreground/70 mx-auto mt-6 max-w-xl text-pretty leading-8">
            {JOIN_DESCRIPTION}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/signup" className={buttonVariants({ variant: 'light', size: 'lg' })}>
              {JOIN_PRIMARY_CTA}
              <ArrowRight />
            </Link>
            <Link
              href="/events"
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'lg' }),
                'text-ink-foreground border border-white/15 hover:bg-white/10',
              )}
            >
              {JOIN_SECONDARY_CTA}
            </Link>
          </div>
        </div>
      </ContentColumn>
    </section>
  );
}
