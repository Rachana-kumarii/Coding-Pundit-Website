import { z } from 'zod';

import {
  EXECUTION_MODES,
  EXECUTION_STATUSES,
  MAX_SOURCE_CODE_LENGTH,
  MAX_STDIN_LENGTH,
  SUPPORTED_LANGUAGES,
} from '../constants';

export const executionRequestSchema = z
  .object({
    language: z.enum(SUPPORTED_LANGUAGES),
    mode: z.enum(EXECUTION_MODES),
    sourceCode: z.string().min(1).max(MAX_SOURCE_CODE_LENGTH),
    stdin: z.string().max(MAX_STDIN_LENGTH).default(''),
    problemId: z.uuid().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.mode !== 'run' && !data.problemId) {
      ctx.addIssue({
        code: 'custom',
        path: ['problemId'],
        message: 'Problem ID is required for test and submit modes',
      });
    }
  });

export const executionResultSchema = z.object({
  status: z.enum(EXECUTION_STATUSES),
  stdout: z.string().nullable(),
  stderr: z.string().nullable(),
  compileOutput: z.string().nullable(),
  executionTimeMs: z.number().nonnegative().nullable(),
  memoryUsedKB: z.number().nonnegative().nullable(),
});
