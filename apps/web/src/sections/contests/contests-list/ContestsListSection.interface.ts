import type { Contest } from '@/features/contests';

export interface ContestsListViewProps {
  upcomingContests: Contest[];
  pastContests: Contest[];
}
