import { z } from 'zod';

import { MAX_BULK_PROBLEMS } from '../constants';
import { createProblemSchema } from './problem.schema';

export const bulkCreateProblemsSchema = z.array(createProblemSchema).min(1).max(MAX_BULK_PROBLEMS);
