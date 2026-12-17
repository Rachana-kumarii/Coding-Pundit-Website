'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { ContentColumn, Marquee } from '@/components';

import {
  LATEST_NEWS_SECTION_LABEL,
  LATEST_NEWS_SECTION_LINK_TEXT,
} from './LatestNewsSection.constants';
import type { LatestNewsViewProps } from './LatestNewsSection.interface';

export function LatestNewsView({ items }: LatestNewsViewProps) {
  return (
    <section
      aria-label={LATEST_NEWS_SECTION_LABEL}
      className="border-border bg-card/80 relative border-y backdrop-blur"
    >
      <ContentColumn className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-8">
        <p className="text-primary flex shrink-0 items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em]">
          <span className="relative flex size-2">
            <span className="bg-primary absolute inline-flex size-full rounded-full opacity-60 motion-safe:animate-ping" />
            <span className="bg-primary relative inline-flex size-2 rounded-full" />
          </span>
          {LATEST_NEWS_SECTION_LABEL}
        </p>

        <Marquee className="min-w-0 flex-1">
          {items.map((item) => (
            <p key={item.id} className="flex shrink-0 items-center gap-3 pr-10 text-sm">
              <span className="text-muted-foreground font-mono text-xs tabular-nums">
                {item.publishedLabel}
              </span>
              <span className="text-foreground">{item.headline}</span>
              <span aria-hidden="true" className="text-gold pl-7">
                ✦
              </span>
            </p>
          ))}
        </Marquee>

        <Link
          href="/news"
          className="text-primary group inline-flex shrink-0 items-center gap-1 text-sm font-medium"
        >
          {LATEST_NEWS_SECTION_LINK_TEXT}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </ContentColumn>
    </section>
  );
}
