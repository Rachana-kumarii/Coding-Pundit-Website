import type { z } from 'zod';

import type {
  dailyChallengeResponseSchema,
  dailyChallengeSchema,
  streakDaySchema,
  streakResponseSchema,
  streakSchema,
  topSolverSchema,
  topSolversResponseSchema,
} from '../schemas';

export type DailyChallenge = z.infer<typeof dailyChallengeSchema>;
export type DailyChallengeResponse = z.infer<typeof dailyChallengeResponseSchema>;

export type StreakDay = z.infer<typeof streakDaySchema>;
export type Streak = z.infer<typeof streakSchema>;
export type StreakResponse = z.infer<typeof streakResponseSchema>;

export type TopSolver = z.infer<typeof topSolverSchema>;
export type TopSolversResponse = z.infer<typeof topSolversResponseSchema>;
