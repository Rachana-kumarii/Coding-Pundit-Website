import rateLimit from '@fastify/rate-limit';
import type { FastifyInstance, FastifyRequest } from 'fastify';

import { RATE_LIMIT_MAX, RATE_LIMIT_WINDOW } from '@/app.constants';
import { ACCESS_COOKIE } from '@/lib/http';
import { getUserIdFromAccessToken } from '@/modules/auth';

async function getRateLimitKey(request: FastifyRequest): Promise<string> {
  const token = request.cookies[ACCESS_COOKIE];
  const userId = token ? await getUserIdFromAccessToken(token) : null;

  return userId ? `user:${userId}` : `ip:${request.ip}`;
}

export async function registerRateLimit(app: FastifyInstance): Promise<void> {
  await app.register(rateLimit, {
    max: RATE_LIMIT_MAX,
    timeWindow: RATE_LIMIT_WINDOW,
    keyGenerator: getRateLimitKey,
  });
}
