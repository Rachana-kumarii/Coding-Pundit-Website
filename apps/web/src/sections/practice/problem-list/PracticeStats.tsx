import Link from 'next/link';
import { Award, CheckCircle2, Flame } from 'lucide-react';

import {
  PRACTICE_STATS_EMPTY_VALUE,
  PRACTICE_STATS_GUEST_CTA,
  PRACTICE_STATS_HEADING,
} from './ProblemListSection.constants';
import type { PracticeStatsProps } from './ProblemListSection.interface';

export function PracticeStats({ session, isReady, stats }: PracticeStatsProps) {
  const isMember = session === 'member';
  const isLoading = !isReady || session === 'loading';

  const items = [
    {
      label: 'Problems solved',
      value: isMember && stats ? String(stats.solvedProblems) : PRACTICE_STATS_EMPTY_VALUE,
      detail: isMember
        ? stats
          ? stats.totalSubmissions > 0
            ? `${stats.acceptanceRate.toFixed(0)}% acceptance rate`
            : 'No submissions yet'
          : 'Stats unavailable'
        : 'Sign in to view solved count',
      icon: CheckCircle2,
    },
    {
      label: 'Day streak',
      value: PRACTICE_STATS_EMPTY_VALUE,
      detail: isMember ? 'Streak tracking coming soon' : 'Sign in to track your streak',
      icon: Flame,
    },
    {
      label: 'Club rank',
      value: PRACTICE_STATS_EMPTY_VALUE,
      detail: isMember ? 'Rankings coming soon' : 'Sign in to see your rank',
      icon: Award,
    },
  ];

  return (
    <section aria-labelledby="practice-stats-heading" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="practice-stats-heading"
          className="text-foreground text-sm font-semibold uppercase tracking-[0.14em]"
        >
          {PRACTICE_STATS_HEADING}
        </h2>
        {session === 'guest' && (
          <Link
            href="/login"
            className="text-primary text-sm font-medium underline-offset-4 hover:underline"
          >
            {PRACTICE_STATS_GUEST_CTA}
          </Link>
        )}
      </div>

      <dl className="grid gap-3 sm:grid-cols-3">
        {items.map(({ label, value, detail, icon: Icon }) => (
          <div
            key={label}
            className="border-border bg-card rounded-card flex flex-col justify-between gap-3 border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <dt className="text-muted-foreground text-sm font-medium">{label}</dt>
              <Icon aria-hidden="true" className="text-primary size-4 shrink-0" />
            </div>
            <div>
              <dd className="font-display text-foreground text-2xl font-semibold tabular-nums sm:text-3xl">
                {isLoading ? (
                  <span
                    aria-hidden="true"
                    className="bg-muted inline-block h-8 w-14 rounded-md motion-safe:animate-pulse"
                  />
                ) : (
                  value
                )}
              </dd>
              <p className="text-muted-foreground mt-1 text-xs">{detail}</p>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
