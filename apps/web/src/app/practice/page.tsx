import type { Metadata } from 'next';

import { ProblemListSection } from '@/sections/practice/problem-list';

export const metadata: Metadata = {
  title: 'Practice',
  description: 'Solve data structures and algorithms problems with Coding Pundit.',
};

interface PracticePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function PracticePage({ searchParams }: PracticePageProps) {
  const params = await searchParams;
  return <ProblemListSection searchParams={params} />;
}
