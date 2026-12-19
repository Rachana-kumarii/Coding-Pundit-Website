import type { Streak, TopSolver } from '@pundit/contracts';

import { mockDailyChallengeStreak, mockTopSolvers } from '../data/daily-challenge.data';

export async function getDailyChallengeStreak(): Promise<Streak> {
  return mockDailyChallengeStreak;
}

export async function getTopSolvers(): Promise<TopSolver[]> {
  return mockTopSolvers;
}
