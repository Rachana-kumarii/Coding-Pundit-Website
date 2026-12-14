export const EVENT_CATEGORIES = [
  'hackathon',
  'workshop',
  'seminar',
  'web-development',
  'dsa',
  'ai-ml',
  'competition',
] as const;

export const EVENT_STATUSES = ['DRAFT', 'PUBLISHED', 'ARCHIVED'] as const;

export const MAX_EVENT_TITLE_LENGTH = 150;
export const MAX_EVENT_SLUG_LENGTH = 180;
export const MAX_EVENT_SUMMARY_LENGTH = 500;
export const MAX_EVENT_DESCRIPTION_LENGTH = 50_000;
