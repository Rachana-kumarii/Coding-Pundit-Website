import type { FastifyInstance } from 'fastify';

import { paginationQuerySchema, problemParamsSchema } from '@pundit/contracts';

import { getAuthenticatedUser } from '@/lib/auth/authorization';
import { ok, paginated } from '@/lib/http';

import { addBookmark, listUserBookmarks, removeBookmark } from '../services/bookmark.service';

export async function bookmarkController(app: FastifyInstance): Promise<void> {
  app.get('/bookmarks', async (request) => {
    const user = await getAuthenticatedUser(request);
    const query = paginationQuerySchema.parse(request.query);
    const result = await listUserBookmarks(user.id, query);

    return paginated(result.data, result.pagination);
  });

  app.post('/bookmarks/:problemId', async (request) => {
    const user = await getAuthenticatedUser(request);
    const { id: problemId } = problemParamsSchema.parse({
      id: (request.params as { problemId: string }).problemId,
    });

    const result = await addBookmark(user.id, problemId);

    return ok(result);
  });

  app.delete('/bookmarks/:problemId', async (request) => {
    const user = await getAuthenticatedUser(request);
    const { id: problemId } = problemParamsSchema.parse({
      id: (request.params as { problemId: string }).problemId,
    });
    const result = await removeBookmark(user.id, problemId);

    return ok(result);
  });
}
