import type { z } from 'zod';

import type { executionRequestSchema, executionResultSchema } from '../schemas';

export type ExecutionRequest = z.infer<typeof executionRequestSchema>;
export type ExecutionResult = z.infer<typeof executionResultSchema>;
