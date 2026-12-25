import type { NewsArticle } from '../interfaces/news.interface';

export const placeholderNews: NewsArticle[] = [
  {
    id: '1',
    slug: 'hacktoberfest-winners-2026',
    headline: 'Coding Pundit members top Hacktoberfest 2026',
    summary: 'Eleven members crossed four merged pull requests during October.',
    publishedAt: '2026-11-03T09:30:00.000Z',
    category: 'Achievement',
  },
  {
    id: '2',
    slug: 'new-committee-announced',
    headline: 'New committee announced for the 2026-27 session',
    summary: 'The incoming committee takes over from the outgoing team this month.',
    publishedAt: '2026-09-05T11:00:00.000Z',
    category: 'Announcement',
    link: { label: 'Meet the team', href: '/core-team' },
  },
  {
    id: '3',
    slug: 'web-dev-bootcamp-recap',
    headline: 'Web development bootcamp draws 120 first-year students',
    summary: 'A four-session introduction to HTML, CSS, and JavaScript.',
    publishedAt: '2026-08-28T14:15:00.000Z',
    category: 'Workshop',
    link: { label: 'Start web development', href: '/learn/web-development' },
  },
];
