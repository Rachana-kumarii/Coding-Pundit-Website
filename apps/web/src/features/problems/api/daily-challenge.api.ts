import type { DailyChallenge, Streak, TopSolver } from '@pundit/contracts';

import { mockDailyChallenge, mockDailyChallengeStreak, mockTopSolvers } from '../data';
import { getDailyResetTime } from '../lib/get-daily-reset-time';

export async function getDailyChallenge(): Promise<DailyChallenge> {
  return { ...mockDailyChallenge, resetsAt: getDailyResetTime() };
}

export async function getDailyChallengeStreak(): Promise<Streak> {
  return mockDailyChallengeStreak;
}

export async function getTopSolvers(): Promise<TopSolver[]> {
  return mockTopSolvers;
}
