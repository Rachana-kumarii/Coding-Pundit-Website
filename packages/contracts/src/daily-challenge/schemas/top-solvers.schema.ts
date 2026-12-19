import { z } from 'zod';

import { DAILY_SOLVE_STATUSES } from '../constants';

export const topSolverSchema = z.object({
  id: z.uuid(),
  rank: z.number().int().positive(),
  fullName: z.string(),
  avatarUrl: z.string().url().nullable(),
  rollNumber: z.string().nullable(),
  timeTakenSeconds: z.number().int().nonnegative(),
  status: z.enum(DAILY_SOLVE_STATUSES),
});

export const topSolversResponseSchema = z.object({ data: z.array(topSolverSchema) });
