import type { Metadata } from 'next';

import { ContestsListSection } from '@/sections/contests/contests-list/ContestsListSection';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Coding Contests',
  description: 'Explore upcoming and past coding contests from the Coding Pundit community.',
};

export default function ContestsPage() {
  return <ContestsListSection />;
}
