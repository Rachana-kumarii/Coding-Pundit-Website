export const SEARCH_GROUP_IDS = [
  'pages',
  'learn',
  'problems',
  'events',
  'contests',
  'discussions',
  'team',
  'news',
  'resources',
  'photos',
] as const;

export const SEARCH_GROUP_LABELS: Record<(typeof SEARCH_GROUP_IDS)[number], string> = {
  pages: 'Pages',
  learn: 'Lessons',
  problems: 'Problems',
  events: 'Events',
  contests: 'Contests',
  discussions: 'Discussions',
  team: 'Core team',
  news: 'News',
  resources: 'Resources',
  photos: 'Photos',
};

export const SEARCH_SUGGESTION_GROUP_IDS: readonly (typeof SEARCH_GROUP_IDS)[number][] = [
  'learn',
  'problems',
  'events',
  'news',
];

export const SEARCH_RESULTS_PER_GROUP = 5;

export const SEARCH_SUGGESTIONS_PER_GROUP = 3;

export const SEARCH_PHOTO_DETAIL = 'Events gallery';

export const SEARCH_INDEX_PATH = '/api/search';

export const SEARCH_INDEX_CACHE_CONTROL =
  'public, max-age=60, s-maxage=300, stale-while-revalidate=300';

export const SEARCH_SOURCE_TIMEOUT_MS = 5_000;
