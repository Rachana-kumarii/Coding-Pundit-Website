import type { FastifyInstance } from 'fastify';

import {
  executionRequestSchema,
  submissionHistoryQuerySchema,
  submissionParamsSchema,
} from '@pundit/contracts';

import { getAuthenticatedUser } from '@/lib/auth/authorization';
import { ValidationError } from '@/lib/errors';
import { ok, paginated } from '@/lib/http';

import { getUserSubmission, listUserSubmissions } from '../services/submission-history.service';
import { getUserSubmissionStats } from '../services/submission-stats.service';
import { getUserProblemProgress } from '../services/submission-progress.service';
import { createAndExecuteSubmission } from '../services/submission.service';

export async function submissionController(app: FastifyInstance): Promise<void> {
  app.post('/judge/run', async (request) => {
    await getAuthenticatedUser(request);
    const input = executionRequestSchema.parse(request.body);

    if (input.mode !== 'run') {
      throw new ValidationError([
        { field: 'mode', message: 'Only run mode is supported by this endpoint' },
      ]);
    }

    return ok(await app.executionProvider.execute(input));
  });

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

  app.get('/submissions/progress', async (request) => {
    const user = await getAuthenticatedUser(request);

    return ok(await getUserProblemProgress(user.id));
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
      throw new ValidationError([
        { field: 'mode', message: 'Use /judge/run to run code without submitting' },
      ]);
    }

    return ok(await createAndExecuteSubmission(input, user.id, app.executionProvider));
  });
}
