import type { z } from 'zod';

import type { adminProblemResponseSchema, problemResponseSchema } from '@pundit/contracts';

export type Problem = z.infer<typeof problemResponseSchema>;

export type AdminProblem = z.infer<typeof adminProblemResponseSchema>;

export interface NextProblem {
  problem: Problem;
  isStarted: boolean;
}
