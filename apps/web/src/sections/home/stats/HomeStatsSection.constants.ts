import type { HomeStatItem } from './HomeStatsSection.interface';

export const HOME_STATS_LABEL = 'Coding Pundit in numbers';

export const HOME_STATS_ITEMS: HomeStatItem[] = [
  { key: 'members', label: 'Members' },
  { key: 'problemsSolved', label: 'Problems solved' },
  { key: 'events', label: 'Events' },
  { key: 'projects', label: 'Projects' },
];

export const HOME_STATS_NUMBER_LOCALE = 'en-IN';
