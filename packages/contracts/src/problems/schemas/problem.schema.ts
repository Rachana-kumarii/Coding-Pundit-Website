import { createSlugSchema } from '../../common/schemas/slug.schema';
import { paginationQuerySchema } from '../../common/schemas/pagination.schema';
import { z } from 'zod';

import {
  DEFAULT_PROBLEM_MEMORY_LIMIT_KB,
  DEFAULT_PROBLEM_TIME_LIMIT_MS,
  MAX_PROBLEM_CONSTRAINTS_LENGTH,
  MAX_PROBLEM_DESCRIPTION_LENGTH,
  MAX_PROBLEM_EXAMPLES,
  MAX_PROBLEM_SLUG_LENGTH,
  MAX_PROBLEM_TAG_LENGTH,
  MAX_PROBLEM_TAGS,
  MAX_PROBLEM_TEST_CASES,
  MAX_PROBLEM_TITLE_LENGTH,
  PROBLEM_DIFFICULTIES,
  PROBLEM_STATUSES,
  RESERVED_PROBLEM_SLUGS,
} from '../constants';

export const problemDifficultySchema = z.enum(PROBLEM_DIFFICULTIES);
export const problemStatusSchema = z.enum(PROBLEM_STATUSES);

export const problemExampleSchema = z.object({
  input: z.string().max(10_000),
  output: z.string().max(10_000),
  explanation: z.string().max(5_000).optional(),
  order: z.number().int().nonnegative().default(0),
});

export const problemTestCaseSchema = z.object({
  input: z.string().max(10_000),
  expectedOutput: z.string().max(10_000),
  isHidden: z.boolean().default(true),
  points: z.number().int().positive().default(1),
  order: z.number().int().nonnegative().default(0),
});

export const problemTagSchema = z
  .string()
  .trim()
  .min(1)
  .max(MAX_PROBLEM_TAG_LENGTH)
  .regex(/[a-z0-9]/i, 'A tag needs at least one letter or number');

const problemSlugSchema = createSlugSchema(MAX_PROBLEM_SLUG_LENGTH, RESERVED_PROBLEM_SLUGS);
const testCasesSchema = z.array(problemTestCaseSchema).min(1).max(MAX_PROBLEM_TEST_CASES);

export const createProblemSchema = z.object({
  title: z.string().trim().min(3).max(MAX_PROBLEM_TITLE_LENGTH),
  slug: problemSlugSchema,
  description: z.string().trim().min(1).max(MAX_PROBLEM_DESCRIPTION_LENGTH),
  constraints: z.string().max(MAX_PROBLEM_CONSTRAINTS_LENGTH).optional(),
  difficulty: problemDifficultySchema.default('EASY'),
  timeLimitMs: z.number().int().positive().max(60_000).default(DEFAULT_PROBLEM_TIME_LIMIT_MS),
  memoryLimitKB: z
    .number()
    .int()
    .positive()
    .max(1_048_576)
    .default(DEFAULT_PROBLEM_MEMORY_LIMIT_KB),
  examples: z.array(problemExampleSchema).max(MAX_PROBLEM_EXAMPLES).default([]),
  testCases: testCasesSchema,
  tags: z.array(problemTagSchema).max(MAX_PROBLEM_TAGS).default([]),
});

export const updateProblemSchema = z
  .object({
    title: z.string().trim().min(3).max(MAX_PROBLEM_TITLE_LENGTH).optional(),
    slug: problemSlugSchema.optional(),
    description: z.string().trim().min(1).max(MAX_PROBLEM_DESCRIPTION_LENGTH).optional(),
    constraints: z.string().max(MAX_PROBLEM_CONSTRAINTS_LENGTH).nullable().optional(),
    difficulty: problemDifficultySchema.optional(),
    status: problemStatusSchema.optional(),
    timeLimitMs: z.number().int().positive().max(60_000).optional(),
    memoryLimitKB: z.number().int().positive().max(1_048_576).optional(),
    examples: z.array(problemExampleSchema).max(MAX_PROBLEM_EXAMPLES).optional(),
    testCases: testCasesSchema.optional(),
    tags: z.array(problemTagSchema).max(MAX_PROBLEM_TAGS).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

export const problemListQuerySchema = paginationQuerySchema.extend({
  search: z.string().trim().min(1).max(100).optional(),
  difficulty: problemDifficultySchema.optional(),
  tag: z.string().trim().min(1).max(40).optional(),
  progress: z.enum(['SOLVED', 'UNSOLVED']).optional(),
});

export const problemAdminListQuerySchema = problemListQuerySchema.extend({
  status: problemStatusSchema.optional(),
});

export const problemParamsSchema = z.object({
  id: z.uuid(),
});

export const problemSlugParamsSchema = z.object({
  slug: z.string().min(1).max(MAX_PROBLEM_SLUG_LENGTH),
});
