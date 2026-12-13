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
