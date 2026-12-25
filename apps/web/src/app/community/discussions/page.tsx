import type { Metadata } from 'next';

import { DiscussionsSection } from '@/sections/community/discussions';

export const metadata: Metadata = {
  title: 'Community Discussions',
  description: 'Ask questions, share knowledge and discuss programming with Coding Pundit members.',
};

export default function CommunityDiscussionsPage() {
  return <DiscussionsSection />;
}
