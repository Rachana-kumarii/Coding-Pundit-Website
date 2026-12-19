import { z } from 'zod';

import { problemDifficultySchema } from '../../problems/schemas/problem.schema';

export const dailyChallengeSchema = z.object({
  number: z.number().int().positive(),
  slug: z.string(),
  title: z.string(),
  difficulty: problemDifficultySchema,
  topics: z.array(z.string()),
  summary: z.string(),
  estimatedMinutes: z.number().int().positive(),
  solvedCount: z.number().int().nonnegative(),
  resetsAt: z.string().datetime(),
});

export const dailyChallengeResponseSchema = z.object({ data: dailyChallengeSchema });
