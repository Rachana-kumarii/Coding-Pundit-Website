import { CalendarPlus } from 'lucide-react';

import { buttonVariants } from '@pundit/ui';

import { getContestCalendarUrl } from '../../lib/get-contest-calendar-url';
import { formatContestDate } from '../../lib/format-contest-date';
import type { Contest } from '../../interfaces/contest.interface';

interface ContestCardProps {
  contest: Contest;
  isPast?: boolean;
}

export function ContestCard({ contest, isPast = false }: ContestCardProps) {
  return (
    <article className="border-border bg-card rounded-card flex flex-col gap-4 border p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-muted-foreground text-sm font-medium">{contest.platform}</span>

        <span className="bg-gold/20 text-foreground rounded-full px-3 py-1 text-xs font-bold">
          {contest.difficulty}
        </span>
      </div>

      <div>
        <h3 className="text-foreground text-xl font-bold">{contest.title}</h3>

        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{contest.description}</p>
      </div>

      <div className="border-border mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <div>
          <p className="text-foreground text-sm font-semibold">
            {formatContestDate(contest.startsAt)}
          </p>

          <p className="text-muted-foreground mt-1 text-xs">{contest.duration}</p>
        </div>

        {contest.registrationUrl && !isPast ? (
          <a
            href={contest.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: 'sm' })}
          >
            View details
          </a>
        ) : isPast ? (
          <span className="text-muted-foreground text-sm font-medium">Finished</span>
        ) : (
          <a
            href={getContestCalendarUrl(contest)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            <CalendarPlus />
            Add to calendar
          </a>
        )}
      </div>
    </article>
  );
}
