export interface DiscussionCategory {
  id: string;
  name: string;
}

export interface Discussion {
  id: string;
  title: string;
  excerpt: string;
  categoryId: DiscussionCategory['id'];
  tag: string;
}
