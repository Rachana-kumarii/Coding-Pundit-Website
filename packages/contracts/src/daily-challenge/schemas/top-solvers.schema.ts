import { z } from 'zod';

export const topSolverSchema = z.object({
  id: z.uuid(),
  rank: z.number().int().positive(),
  fullName: z.string(),
  avatarUrl: z.string().url().nullable(),
  rollNumber: z.string().nullable(),
  score: z.number().int().nonnegative(),
  challengesSolved: z.number().int().nonnegative(),
});

export const topSolversResponseSchema = z.object({
  data: z.array(topSolverSchema),
});
