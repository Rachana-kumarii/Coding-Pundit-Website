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

export const CONTINUE_LEARNING_HEADING = 'Continue learning';

export const CONTINUE_LEARNING_ALL_TRACKS_LABEL = 'All tracks';
