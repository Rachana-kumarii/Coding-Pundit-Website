import type { ProblemPage } from '@/features/problems';

export const PROBLEM_LIST_PAGE_SIZE = 20;

export const PROBLEM_LIST_SEARCH_DELAY_MS = 350;

export const PROBLEM_LIST_SELECT_CLASSES =
  'border-border bg-card text-foreground focus:border-primary focus:ring-primary/20 h-11 w-full cursor-pointer rounded-xl border px-4 text-sm outline-none transition focus:ring-2';

export const EMPTY_PROBLEM_PAGE: ProblemPage = {
  data: [],
  pagination: { page: 1, limit: PROBLEM_LIST_PAGE_SIZE, total: 0, totalPages: 0 },
};

export const PRACTICE_STATS_HEADING = 'Your practice stats';

export const PRACTICE_STATS_GUEST_CTA = 'Log in to track your stats';

export const PRACTICE_STATS_EMPTY_VALUE = '—';

export const PRACTICE_STATS_UNAVAILABLE = 'Could not load this right now';

export const PRACTICE_SOLVED_TEXT = {
  label: 'Problems solved',
  guest: 'Log in to see your solved count',
  noSubmissions: 'No submissions yet',
  acceptanceRate: (rate: number) => `${Math.round(rate)}% acceptance rate`,
} as const;

export const PRACTICE_STREAK_TEXT = {
  label: 'Day streak',
  guest: 'Log in to track your streak',
  longest: (days: number) => `Longest: ${days} ${days === 1 ? 'day' : 'days'}`,
} as const;

export const PRACTICE_RANK_TEXT = {
  label: 'Club rank',
  guest: 'Log in to see your rank',
  comingSoon: 'Rankings coming soon',
} as const;

export const CONTINUE_LEARNING_HEADING = 'Continue learning';

export const CONTINUE_LEARNING_ALL_TRACKS_LABEL = 'All tracks';

export const CONTINUE_LEARNING_STARTED_TEXT = {
  eyebrow: 'Continue where you left off',
  action: 'Continue',
} as const;

export const CONTINUE_LEARNING_NEW_TEXT = {
  eyebrow: 'Recommended next lesson',
  action: 'Start lesson',
} as const;

export const CONTINUE_LEARNING_DONE_TEXT = {
  eyebrow: 'All lessons complete',
  action: 'Browse tracks',
  title: 'Explore all learning tracks',
  detail: 'Review any topic or jump back into practice.',
} as const;
