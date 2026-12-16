export const LEADERBOARD_SECTION_EYEBROW = 'Events';

export const LEADERBOARD_SECTION_HEADING = 'Leaderboard';

export const LEADERBOARD_SECTION_DESCRIPTION =
  'Participant rankings and standings across Coding Pundit events.';

export const LEADERBOARD_PODIUM_HEADING = 'Top performers';

export const LEADERBOARD_TABLE_HEADING = 'All rankings';

export const LEADERBOARD_SCORE_UNIT = 'pts';

export const LEADERBOARD_PODIUM_LIMIT = 3;

export const LEADERBOARD_SECTION_EMPTY_TITLE = 'No rankings yet';

export const LEADERBOARD_SECTION_EMPTY_DESCRIPTION =
  'Leaderboard standings will appear here once event scores are published.';

export const LEADERBOARD_SEARCH_PLACEHOLDER = 'Search by name or roll number...';

export const LEADERBOARD_SEARCH_EMPTY_TITLE = 'No participants match';

export const LEADERBOARD_SEARCH_EMPTY_DESCRIPTION =
  'Try a different participant name or roll number.';

export const LEADERBOARD_SORT_OPTIONS = [
  { value: 'desc', label: 'Score: High to Low' },
  { value: 'asc', label: 'Score: Low to High' },
] as const;

export const LEADERBOARD_FIELD_CLASSES =
  'border-border bg-muted/30 text-foreground focus:border-primary focus:ring-primary/20 h-11 w-full rounded-xl border px-4 text-sm outline-none transition focus:ring-2';

export const LEADERBOARD_PODIUM_DESKTOP_ORDER: Record<number, string> = {
  1: 'md:order-2 md:border-primary/40 md:pb-7 md:shadow-md',
  2: 'md:order-1',
  3: 'md:order-3',
};
