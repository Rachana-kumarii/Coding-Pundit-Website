import type { FastifyInstance } from 'fastify';

import {
  executionRequestSchema,
  submissionHistoryQuerySchema,
  submissionParamsSchema,
} from '@pundit/contracts';

import { getAuthenticatedUser } from '@/lib/auth/authorization';
import { ok, paginated } from '@/lib/http';

import { getUserSubmission, listUserSubmissions } from '../services/submission-history.service';
import { getUserSubmissionStats } from '../services/submission-stats.service';
import { createAndExecuteSubmission } from '../services/submission.service';

export async function submissionController(app: FastifyInstance): Promise<void> {
  app.get('/submissions', async (request) => {
    const user = await getAuthenticatedUser(request);
    const query = submissionHistoryQuerySchema.parse(request.query);
    const result = await listUserSubmissions(user.id, query);

    return paginated(result.data, result.pagination);
  });

  app.get('/submissions/stats', async (request) => {
    const user = await getAuthenticatedUser(request);

    return ok(await getUserSubmissionStats(user.id));
  });

  app.get('/submissions/:id', async (request) => {
    const user = await getAuthenticatedUser(request);
    const { id } = submissionParamsSchema.parse(request.params);

    return ok(await getUserSubmission(id, user.id));
  });

  app.post('/submissions', async (request) => {
    const user = await getAuthenticatedUser(request);
    const input = executionRequestSchema.parse(request.body);

    if (input.mode === 'run') {
      throw new Error('Run mode is not supported by this endpoint.');
    }

    return ok(await createAndExecuteSubmission(input, user.id, app.executionProvider));
  });
}
