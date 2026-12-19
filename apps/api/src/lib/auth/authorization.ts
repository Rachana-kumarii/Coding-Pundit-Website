import type { FastifyRequest } from 'fastify';
import type { Permission } from '@pundit/contracts';

import { ForbiddenError, UnauthenticatedError } from '@/lib/errors';
import { getCurrentUserFromAccessToken } from '@/modules/auth/services/auth.service';

const ACCESS_COOKIE = 'pundit_access';

export async function getOptionalAuthenticatedUser(request: FastifyRequest) {
  const token = request.cookies[ACCESS_COOKIE];

  if (!token) return null;

  try {
    return await getCurrentUserFromAccessToken(token);
  } catch {
    return null;
  }
}

export async function getAuthenticatedUser(request: FastifyRequest) {
  const token = request.cookies[ACCESS_COOKIE];

  if (!token) {
    throw new UnauthenticatedError('Access token is missing');
  }

  return getCurrentUserFromAccessToken(token);
}

export async function requireSuperAdmin(request: FastifyRequest) {
  const user = await getAuthenticatedUser(request);

  if (!user.isSuperAdmin) {
    throw new ForbiddenError('Super Admin access required');
  }

  return user;
}

export async function requirePermission(request: FastifyRequest, permission: Permission) {
  const user = await getAuthenticatedUser(request);

  if (!user.isSuperAdmin && !user.permissions.includes(permission)) {
    throw new ForbiddenError('Insufficient permissions');
  }

  return user;
}
