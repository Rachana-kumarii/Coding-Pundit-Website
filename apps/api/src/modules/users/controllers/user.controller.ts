import type { FastifyInstance } from 'fastify';
import { z } from 'zod';

import { requireSuperAdmin } from '@/lib/auth/authorization';
import { ok, paginated } from '@/lib/http';

import { updateUserSchema, updateUserStatusSchema, userListQuerySchema } from '@pundit/contracts';

import { getUserById, listUsers, updateUser, updateUserStatus } from '../services/user.service';

const userParamsSchema = z.object({
  id: z.uuid(),
});

export async function userController(app: FastifyInstance): Promise<void> {
  app.get('/users', async (request) => {
    await requireSuperAdmin(request);

    const query = userListQuerySchema.parse(request.query);
    const result = await listUsers(query);

    return paginated(result.data, {
      page: query.page,
      limit: query.limit,
      total: result.total,
    });
  });

  app.get('/users/:id', async (request) => {
    await requireSuperAdmin(request);

    const { id } = userParamsSchema.parse(request.params);

    return ok(await getUserById(id));
  });

  app.patch('/users/:id', async (request) => {
    const actor = await requireSuperAdmin(request);

    const { id } = userParamsSchema.parse(request.params);
    const input = updateUserSchema.parse(request.body);

    return ok(await updateUser(id, input, actor.id, request.ip));
  });

  app.patch('/users/:id/status', async (request) => {
    const actor = await requireSuperAdmin(request);

    const { id } = userParamsSchema.parse(request.params);
    const { status } = updateUserStatusSchema.parse(request.body);

    return ok(await updateUserStatus(id, status, actor.id, request.ip));
  });
}
