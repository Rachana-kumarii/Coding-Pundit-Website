export interface DiscussionListItem {
  id: string;
  title: string;
  excerpt: string;
  categoryId: string;
  categoryName: string;
  tag: string;
}

export interface DiscussionCategoryOption {
  id: string;
  name: string;
}

export interface DiscussionsViewProps {
  categories: DiscussionCategoryOption[];
  discussions: DiscussionListItem[];
}
