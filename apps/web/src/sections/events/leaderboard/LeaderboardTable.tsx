'use client';

import { SearchX } from 'lucide-react';
import { useRef } from 'react';

import { Badge, EmptyState, cn } from '@pundit/ui';

import { gsap, useMotion } from '@/lib/gsap';

import { AnimatedScore } from './AnimatedScore';
import {
  LEADERBOARD_SCORE_UNIT,
  LEADERBOARD_SEARCH_EMPTY_DESCRIPTION,
  LEADERBOARD_SEARCH_EMPTY_TITLE,
  LEADERBOARD_SECTION_EMPTY_DESCRIPTION,
  LEADERBOARD_SECTION_EMPTY_TITLE,
} from './LeaderboardSection.constants';
import type { LeaderboardTableProps } from './LeaderboardSection.interface';

export function LeaderboardTable({ entries, hasSearchQuery }: LeaderboardTableProps) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, () => {
    const rows = ref.current?.querySelectorAll<HTMLElement>('[data-ranking-row]');
    if (!rows?.length) return;

    const tween = gsap.from(rows, {
      y: 10,
      autoAlpha: 0,
      duration: 0.45,
      stagger: 0.035,
      ease: 'power2.out',
      clearProps: 'transform,opacity,visibility',
    });

    return () => {
      tween.kill();
    };
  });

  if (entries.length === 0) {
    return (
      <EmptyState
        icon={<SearchX />}
        title={hasSearchQuery ? LEADERBOARD_SEARCH_EMPTY_TITLE : LEADERBOARD_SECTION_EMPTY_TITLE}
        description={
          hasSearchQuery
            ? LEADERBOARD_SEARCH_EMPTY_DESCRIPTION
            : LEADERBOARD_SECTION_EMPTY_DESCRIPTION
        }
      />
    );
  }

  return (
    <div
      ref={ref}
      className="rounded-card border-border bg-card overflow-hidden border shadow-[0_1px_2px_rgb(0_0_0/0.04)]"
    >
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">Leaderboard participant rankings</caption>
        <thead>
          <tr className="border-border bg-muted/40 text-muted-foreground border-b font-mono text-xs uppercase tracking-[0.15em]">
            <th scope="col" className="w-20 px-4 py-3.5 font-medium sm:w-28 sm:px-6">
              Rank
            </th>
            <th scope="col" className="px-2 py-3.5 font-medium sm:px-4">
              Participant
            </th>
            <th scope="col" className="w-28 px-4 py-3.5 text-right font-medium sm:w-36 sm:px-6">
              Score
            </th>
          </tr>
        </thead>
        <tbody className="divide-border divide-y text-sm">
          {entries.map((entry) => {
            const isTopThree = entry.rank <= 3;

            return (
              <tr
                key={entry.id}
                data-ranking-row=""
                className="hover:bg-muted/40 group transition-colors duration-200"
              >
                <td className="px-4 py-3.5 tabular-nums sm:px-6 sm:py-4">
                  {isTopThree ? (
                    <Badge
                      variant={entry.rank === 1 ? 'primary' : 'secondary'}
                      className={cn(
                        'tabular-nums',
                        entry.rank === 1 && 'bg-gold text-ink font-semibold',
                      )}
                    >
                      #{entry.rank}
                    </Badge>
                  ) : (
                    <span className="text-muted-foreground font-mono font-medium">
                      #{entry.rank}
                    </span>
                  )}
                </td>
                <td className="px-2 py-3.5 sm:px-4 sm:py-4">
                  <div className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5">
                    <p className="text-foreground group-hover:text-primary font-medium transition-colors duration-200">
                      {entry.participantName}
                    </p>
                    <p className="text-muted-foreground mt-0.5 font-mono text-xs tabular-nums">
                      {entry.rollNumber}
                    </p>
                  </div>
                </td>
                <td className="text-foreground whitespace-nowrap px-4 py-3.5 text-right font-mono font-semibold tabular-nums sm:px-6 sm:py-4">
                  <AnimatedScore score={entry.score} />{' '}
                  <span className="text-muted-foreground text-xs font-normal">
                    {LEADERBOARD_SCORE_UNIT}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
