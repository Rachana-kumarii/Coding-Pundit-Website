'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants } from '@pundit/ui';

import { getNextStep, useLearnProgress } from '@/features/learn';

import type { ContinueLearningProps } from './LearnTracksSection.interface';

export function ContinueLearning({ lessons }: ContinueLearningProps) {
  const { progress, isReady } = useLearnProgress();
  const step = getNextStep(lessons, progress);
  const title = step ? step.title : 'You finished every lesson';
  const detail = step ? `Up next: ${step.topic}` : 'Put it to use on real problems.';

  return (
    <Link
      href={step?.href ?? '/practice'}
      className="bg-ink text-ink-foreground rounded-card focus-visible:outline-primary group flex flex-col justify-between gap-5 p-6 focus-visible:outline-2 focus-visible:outline-offset-4 sm:flex-row sm:items-center sm:p-8"
    >
      <div className={isReady ? undefined : 'invisible'}>
        <p className="text-gold font-mono text-xs uppercase tracking-[0.2em]">
          {step?.isStarted ? 'Continue where you left off' : step ? 'Start here' : 'All done'}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="text-ink-foreground/70 mt-1 text-sm">{detail}</p>
      </div>
      <span className={buttonVariants({ variant: 'light', size: 'lg' })}>
        {step?.isStarted ? 'Continue' : step ? 'Start learning' : 'Start practising'}
        <ArrowRight className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
