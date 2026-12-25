import { ArrowRight, Trophy } from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@pundit/ui';

import {
  SOLVE_STATUS_LABELS,
  TOP_SOLVERS_EMPTY_TEXT,
  TOP_SOLVERS_LINK_LABEL,
  TOP_SOLVERS_TITLE,
} from './DailyChallengeSection.constants';
import type { TopSolversProps } from './DailyChallengeSection.interface';
import { formatSolveTime } from './format-solve-time';

export function TopSolvers({ solvers }: TopSolversProps) {
  return (
    <section
      aria-labelledby="top-solvers-heading"
      className="border-border min-w-0 border-t pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h3
          id="top-solvers-heading"
          className="text-foreground flex items-center gap-2 text-sm font-semibold"
        >
          <Trophy aria-hidden="true" className="text-primary size-4 shrink-0" />
          {TOP_SOLVERS_TITLE}
        </h3>
        <Link
          href="/events/leaderboard"
          className="text-primary inline-flex items-center gap-1 text-xs font-medium hover:underline"
        >
          {TOP_SOLVERS_LINK_LABEL}
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      {solvers.length === 0 ? (
        <p className="border-border bg-background/60 text-muted-foreground mt-4 rounded-2xl border px-4 py-6 text-center text-sm">
          {TOP_SOLVERS_EMPTY_TEXT}
        </p>
      ) : (
        <ol className="mt-4 space-y-2">
          {solvers.map((solver) => (
            <li
              key={solver.id}
              className="border-border bg-background/60 flex items-center gap-3 rounded-xl border px-3 py-2"
            >
              <span className="text-muted-foreground w-6 shrink-0 font-mono text-xs tabular-nums">
                #{solver.rank}
              </span>
              <span className="text-foreground min-w-0 flex-1 truncate text-sm font-medium">
                {solver.fullName}
              </span>
              <time
                dateTime={`PT${solver.timeTakenSeconds}S`}
                className="text-muted-foreground font-mono text-xs tabular-nums"
              >
                {formatSolveTime(solver.timeTakenSeconds)}
              </time>
              <Badge
                variant={solver.status === 'SOLVED' ? 'secondary' : 'outline'}
                className="px-2 py-0.5"
              >
                {SOLVE_STATUS_LABELS[solver.status]}
              </Badge>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
