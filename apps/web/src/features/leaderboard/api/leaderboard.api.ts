import { placeholderLeaderboardEntries } from '../data';
import type { LeaderboardEntry } from '../interfaces';

export async function getLeaderboardEntries(): Promise<LeaderboardEntry[]> {
  return placeholderLeaderboardEntries;
}
