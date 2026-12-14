import { z } from 'zod';

import { problemDifficultySchema, problemStatusSchema } from './problem.schema';

export const problemExampleResponseSchema = z.object({
  id: z.uuid(),
  problemId: z.uuid(),
  input: z.string(),
  output: z.string(),
  explanation: z.string().nullable(),
  order: z.number().int(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const problemTagResponseSchema = z.object({
  problemId: z.uuid(),
  tagId: z.uuid(),
  tag: z.object({
    id: z.uuid(),
    name: z.string(),
    slug: z.string(),
    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime(),
  }),
});

export const problemResponseSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  constraints: z.string().nullable(),
  difficulty: problemDifficultySchema,
  status: problemStatusSchema,
  timeLimitMs: z.number().int(),
  memoryLimitKB: z.number().int(),
  createdById: z.uuid(),
  examples: z.array(problemExampleResponseSchema),
  tags: z.array(problemTagResponseSchema),
  publishedAt: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const publicProblemListResponseSchema = z.object({
  data: z.array(problemResponseSchema),
  meta: z.object({
    pagination: z.object({
      page: z.number().int().positive(),
      limit: z.number().int().positive(),
      total: z.number().int().nonnegative(),
      totalPages: z.number().int().nonnegative(),
    }),
  }),
});

export const problemTestCaseResponseSchema = z.object({
  id: z.uuid(),
  problemId: z.uuid(),
  input: z.string(),
  expectedOutput: z.string(),
  isHidden: z.boolean(),
  points: z.number().int(),
  order: z.number().int(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const adminProblemResponseSchema = problemResponseSchema.extend({
  testCases: z.array(problemTestCaseResponseSchema),
});

export const adminProblemListResponseSchema = z.object({
  data: z.array(adminProblemResponseSchema),
  meta: z.object({
    pagination: z.object({
      page: z.number().int().positive(),
      limit: z.number().int().positive(),
      total: z.number().int().nonnegative(),
      totalPages: z.number().int().nonnegative(),
    }),
  }),
});
