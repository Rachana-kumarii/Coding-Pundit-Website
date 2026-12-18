import type { Metadata } from 'next';

import { PageHeader } from '@/components';
import { LearnTracksSection } from '@/sections/learn/tracks';

export const metadata: Metadata = {
  title: 'Learn',
  description:
    'Explore structured learning paths for DSA, web development, AI and machine learning with Coding Pundit.',
};

export default function LearnPage() {
  return (
    <>
      <PageHeader
        size="compact"
        eyebrow="Learning hub"
        title="Learn by doing, one small step at a time."
        description="Open a lesson, run the code, move on. We remember where you stopped."
      />
      <LearnTracksSection />
    </>
  );
}
