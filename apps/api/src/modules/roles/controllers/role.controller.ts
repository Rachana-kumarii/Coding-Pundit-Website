import type { FastifyInstance } from 'fastify';
import { z } from 'zod';

import { requireSuperAdmin } from '@/lib/auth/authorization';
import { ok } from '@/lib/http';

import { assignRolesSchema, createRoleSchema, updateRoleSchema } from '@pundit/contracts';

import {
  assignUserRoles,
  createRole,
  deleteRole,
  listRoles,
  updateRole,
} from '../services/role.service';

const roleParamsSchema = z.object({ id: z.uuid() });
const userRoleParamsSchema = z.object({ userId: z.uuid() });

export async function roleController(app: FastifyInstance): Promise<void> {
  app.get('/roles', async (request) => {
    await requireSuperAdmin(request);
    return ok(await listRoles());
  });

  app.post('/roles', async (request, reply) => {
    const actor = await requireSuperAdmin(request);
    const input = createRoleSchema.parse(request.body);
    const role = await createRole(input, actor.id, request.ip);

    return reply.code(201).send(ok(role));
  });

  app.patch('/roles/:id', async (request) => {
    const actor = await requireSuperAdmin(request);
    const { id } = roleParamsSchema.parse(request.params);
    const input = updateRoleSchema.parse(request.body);
    const role = await updateRole(id, input, actor.id, request.ip);

    return ok(role);
  });

  app.delete('/roles/:id', async (request) => {
    const actor = await requireSuperAdmin(request);
    const { id } = roleParamsSchema.parse(request.params);

    await deleteRole(id, actor.id, request.ip);

    return ok({ deleted: true });
  });

  app.put('/roles/users/:userId', async (request) => {
    const actor = await requireSuperAdmin(request);
    const { userId } = userRoleParamsSchema.parse(request.params);
    const input = assignRolesSchema.parse(request.body);
    const assignments = await assignUserRoles(userId, input.roleIds, actor.id, request.ip);

    return ok(assignments);
  });
}
