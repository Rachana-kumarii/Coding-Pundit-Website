import { Check } from 'lucide-react';

import { STREAK_WEEKDAYS } from '@pundit/contracts';
import { cn } from '@pundit/ui';

import {
  STREAK_DAY_LABELS,
  STREAK_DAY_NOT_SOLVED,
  STREAK_DAY_SOLVED,
  STREAK_WEEK_LABEL,
} from './StreakSection.constants';
import type { StreakWeekProps } from './StreakSection.interface';

export function StreakWeek({ week }: StreakWeekProps) {
  const days = week ?? STREAK_WEEKDAYS.map((day) => ({ day, isSolved: false }));

  return (
    <ol
      aria-label={STREAK_WEEK_LABEL}
      aria-hidden={week === null}
      className="grid w-full max-w-md grid-cols-7 gap-1.5 sm:gap-2 lg:w-80 xl:w-96"
    >
      {days.map(({ day, isSolved }) => (
        <li
          key={day}
          className={cn(
            'flex flex-col items-center gap-2 rounded-xl border py-3 text-xs font-medium transition-colors',
            isSolved
              ? 'border-primary/30 bg-secondary text-primary'
              : 'border-border text-muted-foreground',
          )}
        >
          {STREAK_DAY_LABELS[day]}
          <span
            className={cn(
              'flex size-6 items-center justify-center rounded-full',
              isSolved
                ? 'bg-primary text-primary-foreground'
                : 'border-border border-2 border-dashed',
            )}
          >
            {isSolved && <Check aria-hidden="true" className="size-3.5" />}
          </span>
          <span className="sr-only">{isSolved ? STREAK_DAY_SOLVED : STREAK_DAY_NOT_SOLVED}</span>
        </li>
      ))}
    </ol>
  );
}
