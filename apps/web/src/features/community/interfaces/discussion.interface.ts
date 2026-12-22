import type { Route } from 'next';

export interface DiscussionCategory {
  id: string;
  name: string;
}

export interface DiscussionLink {
  label: string;
  href: Route;
}

export interface Discussion {
  id: string;
  title: string;
  excerpt: string;
  categoryId: DiscussionCategory['id'];
  tags: string[];
  author: string;
  votes: number;
  comments: number;
  createdAt: string;
  link: DiscussionLink;
}
