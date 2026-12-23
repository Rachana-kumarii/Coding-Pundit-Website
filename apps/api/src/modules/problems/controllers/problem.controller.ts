import type { FastifyInstance } from 'fastify';
import { z } from 'zod';

import {
  createProblemSchema,
  problemListQuerySchema,
  problemAdminListQuerySchema,
  problemParamsSchema,
  problemSlugParamsSchema,
  updateProblemSchema,
  PERMISSIONS,
} from '@pundit/contracts';

import { getAuthenticatedUser, requirePermission } from '@/lib/auth/authorization';
import { ok, paginated } from '@/lib/http';

import {
  bulkCreateProblems,
  createProblem,
  deleteProblem,
  getPublishedProblem,
  listPublishedProblems,
  listPublishedProblemTopics,
  listPublishedProblemDifficultyCounts,
  listAdminProblems,
  updateProblem,
} from '../services/problem.service';

const bulkCreateProblemsSchema = z.array(createProblemSchema).min(1).max(100);

export async function problemController(app: FastifyInstance): Promise<void> {
  app.get('/problems/topics', async () => {
    return ok(await listPublishedProblemTopics());
  });

  app.get('/problems/difficulty-counts', async () => {
    return ok(await listPublishedProblemDifficultyCounts());
  });

  app.get('/problems', async (request) => {
    const query = problemListQuerySchema.parse(request.query);
    const user = query.progress ? await getAuthenticatedUser(request) : null;
    const result = await listPublishedProblems(query, user?.id);

    return paginated(result.data, result.pagination);
  });

  app.get('/problems/admin', async (request) => {
    await requirePermission(request, PERMISSIONS.CONTENT_READ);
    const query = problemAdminListQuerySchema.parse(request.query);
    const result = await listAdminProblems(query);

    return paginated(result.data, result.pagination);
  });

  app.post('/problems/bulk', async (request) => {
    const actor = await requirePermission(request, PERMISSIONS.CONTENT_WRITE);
    const inputs = bulkCreateProblemsSchema.parse(request.body);

    return ok(await bulkCreateProblems(inputs, actor.id));
  });

  app.get('/problems/:slug', async (request) => {
    const { slug } = problemSlugParamsSchema.parse(request.params);

    return ok(await getPublishedProblem(slug));
  });

  app.post('/problems', async (request) => {
    const actor = await requirePermission(request, PERMISSIONS.CONTENT_WRITE);
    const input = createProblemSchema.parse(request.body);

    return ok(await createProblem(input, actor.id));
  });

  app.patch('/problems/:id', async (request) => {
    const actor = await getAuthenticatedUser(request);
    const { id } = problemParamsSchema.parse(request.params);
    const input = updateProblemSchema.parse(request.body);

    return ok(await updateProblem(id, input, actor));
  });

  app.delete('/problems/:id', async (request) => {
    const actor = await requirePermission(request, PERMISSIONS.CONTENT_DELETE);
    const { id } = problemParamsSchema.parse(request.params);

    return ok(await deleteProblem(id, actor.id));
  });
}
