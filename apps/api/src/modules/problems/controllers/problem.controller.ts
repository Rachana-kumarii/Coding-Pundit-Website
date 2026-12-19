import type { FastifyInstance } from 'fastify';

import {
  createProblemSchema,
  problemListQuerySchema,
  problemAdminListQuerySchema,
  problemParamsSchema,
  problemSlugParamsSchema,
  updateProblemSchema,
  PERMISSIONS,
} from '@pundit/contracts';

import { getOptionalAuthenticatedUser, requirePermission } from '@/lib/auth/authorization';
import { ok, paginated } from '@/lib/http';

import {
  createProblem,
  deleteProblem,
  getPublishedProblem,
  listPublishedProblems,
  listPublishedProblemTopics,
  listPublishedProblemDifficultyCounts,
  listAdminProblems,
  updateProblem,
} from '../services/problem.service';

export async function problemController(app: FastifyInstance): Promise<void> {
  app.get('/problems/topics', async () => {
    return ok(await listPublishedProblemTopics());
  });

  app.get('/problems/difficulty-counts', async () => {
    return ok(await listPublishedProblemDifficultyCounts());
  });

  app.get('/problems', async (request) => {
    const query = problemListQuerySchema.parse(request.query);
    const user = query.progress ? await getOptionalAuthenticatedUser(request) : null;
    const result = await listPublishedProblems(query, user?.id);

    return paginated(result.data, result.pagination);
  });

  app.get('/problems/admin', async (request) => {
    await requirePermission(request, PERMISSIONS.CONTENT_READ);
    const query = problemAdminListQuerySchema.parse(request.query);
    const result = await listAdminProblems(query);

    return paginated(result.data, result.pagination);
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
    const { id } = problemParamsSchema.parse(request.params);
    const input = updateProblemSchema.parse(request.body);

    const permission =
      input.status === 'PUBLISHED' ? PERMISSIONS.CONTENT_PUBLISH : PERMISSIONS.CONTENT_WRITE;

    const actor = await requirePermission(request, permission);

    return ok(await updateProblem(id, input, actor.id));
  });

  app.delete('/problems/:id', async (request) => {
    const actor = await requirePermission(request, PERMISSIONS.CONTENT_DELETE);
    const { id } = problemParamsSchema.parse(request.params);

    return ok(await deleteProblem(id, actor.id));
  });
}
