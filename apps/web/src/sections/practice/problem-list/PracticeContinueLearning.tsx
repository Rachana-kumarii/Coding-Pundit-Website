'use client';

import { ArrowRight, BookOpen } from 'lucide-react';
import Link from 'next/link';

import { getNextStep, useLearnProgress } from '@/features/learn';

import {
  CONTINUE_LEARNING_ALL_TRACKS_LABEL,
  CONTINUE_LEARNING_DONE_TEXT,
  CONTINUE_LEARNING_HEADING,
  CONTINUE_LEARNING_NEW_TEXT,
  CONTINUE_LEARNING_STARTED_TEXT,
} from './ProblemListSection.constants';
import type { PracticeContinueLearningProps } from './ProblemListSection.interface';

export function PracticeContinueLearning({ tracks, lessons }: PracticeContinueLearningProps) {
  const { progress, isReady } = useLearnProgress();
  const step = getNextStep(lessons, progress);
  const activeText = step?.isStarted ? CONTINUE_LEARNING_STARTED_TEXT : CONTINUE_LEARNING_NEW_TEXT;
  const { eyebrow, action } = step ? activeText : CONTINUE_LEARNING_DONE_TEXT;

  return (
    <section aria-labelledby="continue-learning-heading" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="continue-learning-heading"
          className="text-foreground text-sm font-semibold uppercase tracking-[0.14em]"
        >
          {CONTINUE_LEARNING_HEADING}
        </h2>
        <Link
          href="/learn"
          className="text-primary inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
        >
          {CONTINUE_LEARNING_ALL_TRACKS_LABEL}
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      <div className="border-border bg-card rounded-card space-y-4 border p-4 sm:p-5">
        <Link
          href={step?.href ?? '/learn'}
          className="border-border bg-muted/40 hover:bg-muted/70 focus-visible:outline-primary group flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:flex-row sm:items-center"
        >
          <div className={isReady ? 'min-w-0' : 'invisible min-w-0'}>
            <p className="text-primary font-mono text-xs uppercase tracking-[0.18em]">{eyebrow}</p>
            <p className="text-foreground mt-1 truncate font-semibold">
              {step ? step.title : CONTINUE_LEARNING_DONE_TEXT.title}
            </p>
            <p className="text-muted-foreground mt-0.5 truncate text-sm">
              {step ? `Up next: ${step.topic}` : CONTINUE_LEARNING_DONE_TEXT.detail}
            </p>
          </div>
          <span className="text-primary inline-flex shrink-0 items-center gap-1.5 text-sm font-medium">
            <BookOpen aria-hidden="true" className="size-4" />
            {action}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </span>
        </Link>

        <ul className="grid gap-3 sm:grid-cols-3">
          {tracks.map((track) => (
            <li key={track.id} className="min-w-0">
              <Link
                href={track.href}
                className="border-border bg-background hover:bg-muted/60 focus-visible:outline-primary group flex h-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <div className="min-w-0">
                  <p className="text-foreground truncate text-sm font-medium">{track.title}</p>
                  <p className="text-muted-foreground mt-0.5 truncate text-xs">{track.tagline}</p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="text-muted-foreground group-hover:text-primary size-4 shrink-0 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
