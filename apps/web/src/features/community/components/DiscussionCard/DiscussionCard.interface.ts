import type { ReactNode } from 'react';

import type { DiscussionLink } from '../../interfaces/discussion.interface';

export interface DiscussionCardProps {
  title: string;
  excerpt: string;
  categoryName: string;
  tags: string[];
  author: string;
  votes: number;
  comments: number;
  icon: ReactNode;
  link: DiscussionLink;
}
