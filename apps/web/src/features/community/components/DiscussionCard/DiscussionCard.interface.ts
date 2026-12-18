import type { ReactNode } from 'react';

import type { DiscussionLink } from '../../interfaces/discussion.interface';

export interface DiscussionCardProps {
  title: string;
  excerpt: string;
  categoryName: string;
  tag: string;
  icon: ReactNode;
  link: DiscussionLink;
}
