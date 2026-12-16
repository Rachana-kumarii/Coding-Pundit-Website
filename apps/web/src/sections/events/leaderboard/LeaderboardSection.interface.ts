import type { LeaderboardEntry } from '@/features/leaderboard';

export interface LeaderboardSectionViewProps {
  entries: LeaderboardEntry[];
}

export interface LeaderboardPodiumProps {
  entries: LeaderboardEntry[];
}

export interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  hasSearchQuery: boolean;
}

export interface AnimatedScoreProps {
  score: number;
}
