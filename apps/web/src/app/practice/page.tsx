import type { Metadata } from 'next';

import { ProblemListSection } from '@/sections/practice/problem-list';

export const metadata: Metadata = {
  title: 'Practice',
  description: 'Solve data structures and algorithms problems with Coding Pundit.',
};

export default function PracticePage() {
  return <ProblemListSection />;
}
