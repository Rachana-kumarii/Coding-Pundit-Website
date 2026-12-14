import type { z } from 'zod';

import type {
  createProblemSchema,
  problemExampleSchema,
  problemListQuerySchema,
  problemAdminListQuerySchema,
  problemTestCaseSchema,
  updateProblemSchema,
} from '../schemas';

export type ProblemExampleInput = z.infer<typeof problemExampleSchema>;
export type ProblemTestCaseInput = z.infer<typeof problemTestCaseSchema>;
export type CreateProblemInput = z.infer<typeof createProblemSchema>;
export type UpdateProblemInput = z.infer<typeof updateProblemSchema>;
export type ProblemListQuery = z.infer<typeof problemListQuerySchema>;
export type ProblemAdminListQuery = z.infer<typeof problemAdminListQuerySchema>;
