import { CalendarPlus, Clock } from 'lucide-react';

import { Badge, buttonVariants } from '@pundit/ui';

import { formatContestDate } from '../../lib/format-contest-date';
import { getContestCalendarUrl } from '../../lib/get-contest-calendar-url';

import { ContestCountdown } from './ContestCountdown';
import type { NextContestCardProps } from './NextContestCard.interface';

export function NextContestCard({ contest }: NextContestCardProps) {
  return (
    <article className="bg-ink text-ink-foreground rounded-card p-6 sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-gold font-mono text-xs uppercase tracking-[0.2em]">Next contest</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-4xl">
            {contest.title}
          </h2>
          <p className="text-ink-foreground/70 mt-3 max-w-xl leading-7">{contest.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Badge variant="glass">
              <Clock />
              {formatContestDate(contest.startsAt)} IST
            </Badge>
            <Badge variant="glass">{contest.duration}</Badge>
            <Badge variant="glass">{contest.difficulty}</Badge>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <ContestCountdown startsAt={contest.startsAt} endsAt={contest.endsAt} />
          <div className="flex flex-wrap gap-3">
            {contest.registrationUrl && (
              <a
                href={contest.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ className: 'flex-1' })}
              >
                Register
              </a>
            )}
            <a
              href={getContestCalendarUrl(contest)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'light', className: 'flex-1' })}
            >
              <CalendarPlus />
              Add to calendar
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
