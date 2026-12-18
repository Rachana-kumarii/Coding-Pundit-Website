import type { DiscussionLink } from '@/features/community';

export interface DiscussionListItem {
  id: string;
  title: string;
  excerpt: string;
  categoryId: string;
  categoryName: string;
  tag: string;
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
