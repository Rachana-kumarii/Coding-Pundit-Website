export const FILTER_BAR_SECTION_EYEBROW = 'Events';

export const FILTER_BAR_SECTION_HEADING = 'Workshops, contests and talks';

export const FILTER_BAR_SECTION_DESCRIPTION =
  'Discover hackathons, workshops, competitions and more.';

export const FILTER_BAR_SECTION_SEARCH_PLACEHOLDER = 'Search events...';

export const FILTER_BAR_SECTION_SEARCH_BUTTON = 'Search';

export const FILTER_BAR_SECTION_EMPTY_TITLE = 'No events match';

export const FILTER_BAR_SECTION_EMPTY_MESSAGE = 'Try another search, status or category.';

export const FILTER_BAR_ALL_CATEGORIES = { value: 'all', label: 'All Categories' } as const;

export const FILTER_BAR_STATUS_OPTIONS = [
  { value: 'all', label: 'All Events' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'past', label: 'Past' },
] as const;

export const FILTER_BAR_FIELD_CLASSES =
  'border-border bg-muted/30 text-foreground focus:border-primary focus:ring-primary/20 h-11 w-full rounded-xl border px-4 text-sm outline-none transition focus:ring-2';
