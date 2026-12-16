import type { Metadata } from 'next';

import { LeaderboardSection } from '@/sections/events/leaderboard';

export const metadata: Metadata = {
  title: 'Leaderboard',
  description: 'Participant rankings and standings for Coding Pundit events.',
};

export const revalidate = 3600;

export default function EventsLeaderboardPage() {
  return <LeaderboardSection />;
}
