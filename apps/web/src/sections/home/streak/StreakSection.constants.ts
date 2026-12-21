import type { StreakDay } from '@pundit/contracts';

export const STREAK_TITLE = 'Keep your streak alive';

export const STREAK_DESCRIPTION = 'Solve one problem a day and watch your streak grow.';

export const STREAK_LOGIN_CTA = 'Log in to track your streak';

export const STREAK_PRACTICE_CTA = 'Solve a problem';

export const STREAK_CURRENT_LABEL = 'Current streak';

export const STREAK_SOLVED_LABEL = 'Problems solved';

export const STREAK_WEEK_LABEL = 'This week';

export const STREAK_DAY_SOLVED = 'solved';

export const STREAK_DAY_NOT_SOLVED = 'not solved';

export const STREAK_DAY_LABELS: Record<StreakDay['day'], string> = {
  MON: 'Mon',
  TUE: 'Tue',
  WED: 'Wed',
  THU: 'Thu',
  FRI: 'Fri',
  SAT: 'Sat',
  SUN: 'Sun',
};
