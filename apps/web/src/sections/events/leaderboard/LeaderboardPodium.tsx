'use client';

import { Award, Medal, Trophy } from 'lucide-react';
import { useRef } from 'react';

import { Badge, Card, cn } from '@pundit/ui';

import { gsap, useMotion } from '@/lib/gsap';

import { AnimatedScore } from './AnimatedScore';
import {
  LEADERBOARD_PODIUM_DESKTOP_ORDER,
  LEADERBOARD_PODIUM_HEADING,
  LEADERBOARD_SCORE_UNIT,
} from './LeaderboardSection.constants';
import type { LeaderboardPodiumProps } from './LeaderboardSection.interface';

function RankIcon({ rank }: { rank: number }) {
  if (rank === 1) return <Trophy className="size-3.5" aria-hidden="true" />;
  if (rank === 2) return <Medal className="size-3.5" aria-hidden="true" />;
  return <Award className="size-3.5" aria-hidden="true" />;
}

export function LeaderboardPodium({ entries }: LeaderboardPodiumProps) {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, () => {
    const cards = ref.current?.querySelectorAll<HTMLElement>('[data-podium-card]');
    if (!cards?.length) return;

    const tween = gsap.from(cards, {
      y: 18,
      autoAlpha: 0,
      scale: (index) => (cards[index]?.dataset.rank === '1' ? 0.96 : 0.99),
      duration: 0.65,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity,visibility',
    });

    return () => {
      tween.kill();
    };
  });

  return (
    <section ref={ref} aria-labelledby="leaderboard-podium-heading">
      <h2
        id="leaderboard-podium-heading"
        className="text-muted-foreground motion-safe:animate-fade-up mb-4 font-mono text-xs font-medium uppercase tracking-[0.18em]"
      >
        {LEADERBOARD_PODIUM_HEADING}
      </h2>

      <div className="grid gap-3 md:grid-cols-3 md:items-end md:gap-5">
        {entries.map((entry) => {
          const isFirst = entry.rank === 1;

          return (
            <Card
              key={entry.id}
              data-podium-card=""
              data-rank={entry.rank}
              className={cn(
                'hover:border-primary/40 flex flex-row items-center justify-between gap-3 p-4 hover:shadow-md motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-[var(--ease-out-expo)] motion-safe:hover:-translate-y-0.5 md:flex-col md:items-start md:justify-between md:gap-5 md:p-6',
                isFirst &&
                  'border-primary/40 bg-secondary/25 ring-gold/30 shadow-[0_12px_32px_-16px_oklch(0.8_0.13_80/0.45)] ring-1 hover:shadow-[0_18px_38px_-16px_oklch(0.8_0.13_80/0.55)]',
                LEADERBOARD_PODIUM_DESKTOP_ORDER[entry.rank],
              )}
            >
              <div className="flex min-w-0 items-center gap-3 md:w-full md:flex-col md:items-start md:gap-4">
                <Badge
                  variant={isFirst ? 'primary' : 'secondary'}
                  className={cn(
                    'shrink-0 tabular-nums',
                    isFirst && 'bg-gold text-ink font-semibold',
                  )}
                >
                  <RankIcon rank={entry.rank} />#{entry.rank}
                </Badge>

                <div className="min-w-0">
                  <p className="text-foreground truncate text-base font-semibold tracking-tight md:text-lg">
                    {entry.participantName}
                  </p>
                  <p className="text-muted-foreground mt-0.5 font-mono text-xs tabular-nums">
                    {entry.rollNumber}
                  </p>
                </div>
              </div>

              <p className="text-foreground shrink-0 font-mono text-sm font-semibold tabular-nums md:text-2xl">
                <AnimatedScore score={entry.score} />{' '}
                <span className="text-muted-foreground text-xs font-normal md:text-sm">
                  {LEADERBOARD_SCORE_UNIT}
                </span>
              </p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
