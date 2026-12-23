import type { Route } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { buttonVariants } from '@pundit/ui';

import { DIFFICULTY_LABELS } from '@/features/problems';

import type { NextProblemCardProps } from './ProblemListSection.interface';

export function NextProblemCard({ problem, isStarted }: NextProblemCardProps) {
  return (
    <Link
      href={`/practice/${problem.slug}` as Route}
      className="bg-ink text-ink-foreground rounded-card focus-visible:outline-primary group flex min-h-56 flex-col justify-between gap-6 p-6 focus-visible:outline-2 focus-visible:outline-offset-4 sm:min-h-40 sm:flex-row sm:items-center sm:p-8"
    >
      <div className="min-w-0">
        <p className="text-gold font-mono text-xs uppercase tracking-[0.2em]">
          {isStarted ? 'Finish what you started' : 'Solve this next'}
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">{problem.title}</h2>
        <p className="text-ink-foreground/70 mt-2 text-sm">
          {[
            DIFFICULTY_LABELS[problem.difficulty],
            ...problem.tags.slice(0, 2).map(({ tag }) => tag.name),
          ].join(' · ')}
        </p>
      </div>
      <span className={buttonVariants({ variant: 'light', size: 'lg' })}>
        {isStarted ? 'Continue' : 'Start solving'}
        <ArrowRight className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
