import type { Route } from 'next';

export const EVENTS_NAV_ITEMS: {
  key: 'events' | 'leaderboard';
  label: string;
  href: Route;
}[] = [
  { key: 'events', label: 'All Events', href: '/events' },
  { key: 'leaderboard', label: 'Leaderboard', href: '/events/leaderboard' },
];
