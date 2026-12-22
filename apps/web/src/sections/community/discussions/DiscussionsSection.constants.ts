import { BookOpen, BrainCircuit, Code2, HeartHandshake, Lightbulb, Trophy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const DISCUSSIONS_EYEBROW = 'Community';

export const DISCUSSIONS_TITLE = 'Learn together. Solve together. Build together.';

export const DISCUSSIONS_DESCRIPTION =
  'Ask doubts, share resources and show off projects with developers from every year.';

export const DISCUSSIONS_PREVIEW_NOTICE =
  'Preview — posting and replies open together with member accounts.';

export const DISCUSSIONS_ALL_CATEGORIES = 'All topics';

export const DISCUSSIONS_SEARCH_PLACEHOLDER = 'Search discussions';

export const DISCUSSIONS_FEED_TABS = [
  { value: 'trending', label: 'Trending' },
  { value: 'recent', label: 'Recent' },
  { value: 'unanswered', label: 'Unanswered' },
] as const;

export const DISCUSSIONS_FEED_LABEL = 'Discussion feed';

export const DISCUSSIONS_TOPICS_LABEL = 'Discussion topics';

export const DISCUSSIONS_EMPTY_TITLE = 'No discussions match';

export const DISCUSSIONS_EMPTY_MESSAGE = 'Try another topic or a different search.';

export const DISCUSSIONS_CATEGORY_ICONS: Record<string, LucideIcon | undefined> = {
  dsa: BrainCircuit,
  web: Code2,
  cp: Trophy,
  projects: Lightbulb,
  mentorship: HeartHandshake,
  resources: BookOpen,
};
