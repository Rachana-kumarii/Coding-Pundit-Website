import type { DiscussionLink } from '@/features/community';

export interface DiscussionListItem {
  id: string;
  title: string;
  excerpt: string;
  categoryId: string;
  categoryName: string;
  tags: string[];
  author: string;
  votes: number;
  comments: number;
  createdAt: string;
  link: DiscussionLink;
}

export interface DiscussionCategoryOption {
  id: string;
  name: string;
  count: number;
}

export interface DiscussionsViewProps {
  categories: DiscussionCategoryOption[];
  discussions: DiscussionListItem[];
}
