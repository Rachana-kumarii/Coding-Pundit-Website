import { z } from 'zod';

import { apiFetch } from '@/lib/api/api-client';

const problemProgressSchema = z.object({
  status: z.enum(['ATTEMPTED', 'SOLVED']),
  attemptsCount: z.number(),
  bestPoints: z.number(),
  solvedAt: z.coerce.date().nullable(),
  lastAttemptAt: z.coerce.date(),
  problem: z.object({
    id: z.string(),
    title: z.string(),
    slug: z.string(),
    difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']),
  }),
});

export type ProblemProgress = z.infer<typeof problemProgressSchema>;

export async function getUserProblemProgress(): Promise<ProblemProgress[]> {
  return apiFetch('/submissions/progress', z.array(problemProgressSchema));
}
