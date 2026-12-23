import { STREAK_CURRENT_LABEL, STREAK_SOLVED_LABEL } from './StreakSection.constants';
import type { StreakStatsProps } from './StreakSection.interface';

export function StreakStats({ streak }: StreakStatsProps) {
  const stats = [
    {
      label: STREAK_CURRENT_LABEL,
      value: `${streak.currentStreak} ${streak.currentStreak === 1 ? 'day' : 'days'}`,
    },
    { label: STREAK_SOLVED_LABEL, value: streak.problemsSolved },
  ];

  return (
    <dl className="flex gap-8">
      {stats.map(({ label, value }) => (
        <div key={label} className="flex flex-col-reverse">
          <dt className="text-muted-foreground text-xs">{label}</dt>
          <dd className="font-display text-foreground text-2xl font-semibold tabular-nums">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
