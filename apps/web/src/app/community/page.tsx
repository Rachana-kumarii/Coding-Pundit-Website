import type { Metadata } from 'next';

import { CommunityLandingSection } from '@/sections/community/landing';

export const metadata: Metadata = {
  title: 'Community',
  description: 'Connect, collaborate, ask questions and grow with the Coding Pundit community.',
};

export default function CommunityPage() {
  return <CommunityLandingSection />;
}
