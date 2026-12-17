import type { NavGroup, NavItem } from '../types/navigation.types';

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Learn', href: '/learn' },
  { label: 'Practice', href: '/practice' },
  { label: 'Submissions', href: '/submissions' },
  { label: 'About', href: '/about' },
  { label: 'Events', href: '/events' },
  { label: 'News', href: '/news' },
  { label: 'Contests', href: '/contests' },
  { label: 'Community', href: '/community' },
];

export const accountNav = {
  login: { label: 'Log in', href: '/login' },
  signup: { label: 'Join the club', href: '/signup' },
} satisfies Record<string, NavItem>;

export const footerNav: NavGroup[] = [
  {
    title: 'Explore',
    items: [
      { label: 'About', href: '/about' },
      { label: 'Core team', href: '/about#core-team' },
      { label: 'Events', href: '/events' },
      { label: 'News', href: '/news' },
    ],
  },
  {
    title: 'Community',
    items: [
      { label: 'Discussions', href: '/community' },
      { label: 'Join the club', href: '/signup' },
      { label: 'Log in', href: '/login' },
    ],
  },
];
