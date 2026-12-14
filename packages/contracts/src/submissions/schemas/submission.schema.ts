import { paginationQuerySchema } from '../../common/schemas/pagination.schema';
import { z } from 'zod';

export const submissionStatusSchema = z.enum([
  'QUEUED',
  'PROCESSING',
  'ACCEPTED',
  'WRONG_ANSWER',
  'TIME_LIMIT_EXCEEDED',
  'MEMORY_LIMIT_EXCEEDED',
  'COMPILATION_ERROR',
  'RUNTIME_ERROR',
  'INTERNAL_ERROR',
]);

export const submissionModeSchema = z.enum(['TEST', 'SUBMIT']);

export const submissionHistoryQuerySchema = paginationQuerySchema.extend({
  problemId: z.uuid().optional(),
  status: submissionStatusSchema.optional(),
  mode: submissionModeSchema.optional(),
});

export const submissionParamsSchema = z.object({
  id: z.uuid(),
});

export type SubmissionHistoryQuery = z.infer<typeof submissionHistoryQuerySchema>;

export const submissionExecutionStatusSchema = z.enum([
  'accepted',
  'wrong_answer',
  'time_limit_exceeded',
  'memory_limit_exceeded',
  'compilation_error',
  'runtime_error',
  'internal_error',
]);

export const submissionTestCaseResultSchema = z.object({
  testCaseOrder: z.number().int().nonnegative(),
  isHidden: z.boolean(),
  status: submissionExecutionStatusSchema,
  stdout: z.string().nullable(),
  stderr: z.string().nullable(),
  compileOutput: z.string().nullable(),
  executionTimeMs: z.number().nonnegative().nullable(),
  memoryUsedKB: z.number().nonnegative().nullable(),
});

export const submissionExecutionResponseSchema = z.object({
  id: z.uuid(),
  mode: submissionModeSchema,
  status: submissionExecutionStatusSchema,
  passedTestCases: z.number().int().nonnegative(),
  totalTestCases: z.number().int().nonnegative(),
  pointsEarned: z.number().nonnegative(),
  totalPoints: z.number().nonnegative(),
  executionTimeMs: z.number().nonnegative(),
  memoryUsedKB: z.number().nonnegative(),
  results: z.array(submissionTestCaseResultSchema),
});

export type SubmissionExecutionResponse = z.infer<typeof submissionExecutionResponseSchema>;

const submissionProblemSchema = z.object({
  title: z.string(),
  slug: z.string(),
  difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']),
});

export const submissionHistoryItemSchema = z.object({
  id: z.uuid(),
  problemId: z.uuid(),
  language: z.string(),
  mode: submissionModeSchema,
  status: submissionStatusSchema,
  passedTestCases: z.number().int().nonnegative(),
  totalTestCases: z.number().int().nonnegative(),
  pointsEarned: z.number().int().nonnegative(),
  totalPoints: z.number().int().nonnegative(),
  executionTimeMs: z.number().int().nonnegative().nullable(),
  memoryUsedKB: z.number().int().nonnegative().nullable(),
  createdAt: z.string().datetime(),
  problem: submissionProblemSchema,
});

export const submissionDetailSchema = submissionHistoryItemSchema.extend({
  sourceCode: z.string(),
  results: z.array(
    z.object({
      testCaseOrder: z.number().int().nonnegative(),
      isHidden: z.boolean(),
      points: z.number().int().nonnegative(),
      status: submissionStatusSchema,
      stdout: z.string().nullable(),
      stderr: z.string().nullable(),
      compileOutput: z.string().nullable(),
      executionTimeMs: z.number().int().nonnegative().nullable(),
      memoryUsedKB: z.number().int().nonnegative().nullable(),
    }),
  ),
});

export const submissionStatsSchema = z.object({
  totalSubmissions: z.number().int().nonnegative(),
  acceptedSubmissions: z.number().int().nonnegative(),
  solvedProblems: z.number().int().nonnegative(),
  acceptanceRate: z.number().nonnegative(),
  languageStats: z.array(
    z.object({
      language: z.string(),
      submissions: z.number().int().nonnegative(),
    }),
  ),
});

export type SubmissionHistoryItem = z.infer<typeof submissionHistoryItemSchema>;
export type SubmissionDetail = z.infer<typeof submissionDetailSchema>;
export type SubmissionStats = z.infer<typeof submissionStatsSchema>;
