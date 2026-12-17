import type { Metadata } from 'next';

import { DiscussionsSection } from '@/sections/community/discussions';

export const metadata: Metadata = {
  title: 'Community',
  description: 'Discussions, resources and projects from the Coding Pundit community.',
};

export default function CommunityPage() {
  return <DiscussionsSection />;
}
