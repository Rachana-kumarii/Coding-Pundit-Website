import type { z } from 'zod';

import type {
  streakWeekSchema,
  streakSchema,
  streakResponseSchema,
  topSolverSchema,
  topSolversResponseSchema,
} from '../schemas';

export type StreakWeek = z.infer<typeof streakWeekSchema>;
export type Streak = z.infer<typeof streakSchema>;
export type StreakResponse = z.infer<typeof streakResponseSchema>;

export type TopSolver = z.infer<typeof topSolverSchema>;
export type TopSolversResponse = z.infer<typeof topSolversResponseSchema>;
