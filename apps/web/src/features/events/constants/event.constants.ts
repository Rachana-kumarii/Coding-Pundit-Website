export const DEFAULT_UPCOMING_EVENTS_LIMIT = 3;

export const EVENT_DATE_LOCALE = 'en-IN';

export const EVENT_TIME_ZONE = 'Asia/Kolkata';

export const EVENT_NOT_FOUND_STATUSES = [404, 414, 422];

export const EVENT_FIELD_LABELS: Record<string, string> = {
  title: 'Title',
  slug: 'Slug',
  summary: 'Summary',
  description: 'Description',
  category: 'Category',
  startsAt: 'Start date and time',
  endsAt: 'End date and time',
  location: 'Location',
  coverImageUrl: 'Cover image URL',
  registrationUrl: 'External registration URL',
};

export const EVENT_RUNNING_LABEL = 'Happening now';

export const EVENT_CATEGORIES = [
  { value: 'hackathon', label: 'Hackathon' },
  { value: 'workshop', label: 'Workshop' },
  { value: 'seminar', label: 'Seminar' },
  { value: 'web-development', label: 'Web Development' },
  { value: 'dsa', label: 'DSA' },
  { value: 'ai-ml', label: 'AI / ML' },
  { value: 'competition', label: 'Competition' },
] as const;
