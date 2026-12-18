import type { Route } from 'next';

export type NewsCategory = 'Achievement' | 'Announcement' | 'Workshop';

export interface NewsLink {
  label: string;
  href: Route;
}

export interface NewsArticle {
  id: string;
  slug: string;
  headline: string;
  summary: string;
  publishedAt: string;
  category: NewsCategory;
  link?: NewsLink;
}
