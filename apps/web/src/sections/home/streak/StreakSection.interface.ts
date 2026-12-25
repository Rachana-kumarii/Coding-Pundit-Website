import type { Streak } from '@pundit/contracts';

export type StreakState =
  | { status: 'loading' | 'guest' | 'unavailable'; streak: null }
  | { status: 'member'; streak: Streak };

export interface StreakWeekProps {
  week: Streak['week'] | null;
}

export interface StreakStatsProps {
  streak: Streak;
}
