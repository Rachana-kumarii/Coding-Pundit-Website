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
        eyebrow="Learning hub"
        title="Learn. Build. Become a better developer."
        description="Structured learning paths to help you master computer science fundamentals, build real projects and grow as a developer."
      />
      <LearnTracksSection />
    </>
  );
}
