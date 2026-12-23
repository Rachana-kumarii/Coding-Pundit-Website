'use client';

import { ArrowRight, Flame } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, cn } from '@pundit/ui';

import { ContentColumn } from '@/components';

import {
  STREAK_DESCRIPTION,
  STREAK_LOGIN_CTA,
  STREAK_PRACTICE_CTA,
  STREAK_TITLE,
} from './StreakSection.constants';
import { StreakStats } from './StreakStats';
import { StreakWeek } from './StreakWeek';
import { useStreak } from './use-streak';

export function StreakSection() {
  const { status, streak } = useStreak();
  const isGuest = status === 'loading' || status === 'guest';

  return (
    <section aria-labelledby="streak-title" className="pt-16 sm:pt-20">
      <ContentColumn>
        <div className="rounded-card border-border bg-card grid gap-6 border p-5 sm:p-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8">
          <div className="flex items-start gap-4">
            <div className="bg-secondary text-primary flex size-11 shrink-0 items-center justify-center rounded-2xl">
              <Flame className="size-5" />
            </div>
            <div>
              <h2 id="streak-title" className="text-xl font-semibold tracking-tight">
                {STREAK_TITLE}
              </h2>
              <p className="text-muted-foreground mt-1 text-sm leading-6">{STREAK_DESCRIPTION}</p>
            </div>
          </div>

          <StreakWeek week={streak?.week ?? null} />

          <div
            className={cn(
              'flex flex-wrap items-center gap-x-8 gap-y-4 lg:justify-end',
              status === 'loading' && 'invisible',
            )}
          >
            {streak && <StreakStats streak={streak} />}
            <Link href={isGuest ? '/login' : '/practice'} className={buttonVariants()}>
              {isGuest ? STREAK_LOGIN_CTA : STREAK_PRACTICE_CTA}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </ContentColumn>
    </section>
  );
}
