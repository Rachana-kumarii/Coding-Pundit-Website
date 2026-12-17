import { createHash } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';

import { getAuthenticatedUser, requireSuperAdmin } from '@/lib/auth/authorization';
import { ok, paginated } from '@/lib/http';

import { ERROR_CODES } from '@pundit/contracts';

import { AppError } from '@/lib/errors';

import {
  updateMyProfileSchema,
  updateUserSchema,
  updateUserStatusSchema,
  userListQuerySchema,
} from '@pundit/contracts';

import {
  getUserById,
  listUsers,
  updateMyProfile,
  updateUser,
  updateUserStatus,
} from '../services/user.service';

const userParamsSchema = z.object({
  id: z.uuid(),
});

export async function userController(app: FastifyInstance): Promise<void> {
  app.post('/users/me/avatar/signature', async (request) => {
    const actor = await getAuthenticatedUser(request);
    const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } =
      await import('@/config').then(({ env }) => env);

    if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
      throw new AppError(503, ERROR_CODES.INTERNAL_ERROR, 'Avatar uploads are not configured');
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const publicId = `coding-pundit/avatars/${actor.id}`;
    const params = { public_id: publicId, timestamp };
    const signaturePayload = Object.entries(params)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}=${value}`)
      .join('&');

    const signature = createHash('sha256')
      .update(`${signaturePayload}${CLOUDINARY_API_SECRET}`)
      .digest('hex');

    return ok({
      cloudName: CLOUDINARY_CLOUD_NAME,
      apiKey: CLOUDINARY_API_KEY,
      timestamp,
      publicId,
      signature,
    });
  });

  app.patch('/users/me', async (request) => {
    const actor = await getAuthenticatedUser(request);
    const input = updateMyProfileSchema.parse(request.body);

    await updateMyProfile(actor.id, input, request.ip);
    return ok(await getAuthenticatedUser(request));
  });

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
