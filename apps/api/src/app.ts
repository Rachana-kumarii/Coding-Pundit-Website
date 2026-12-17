import { randomUUID } from 'node:crypto';

import cookie from '@fastify/cookie';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import Fastify, { type FastifyInstance } from 'fastify';

import { env } from '@/config';
import { API_VERSION_PREFIX } from '@/lib/http';
import { registerErrorHandler, registerJudgePlugin } from '@/plugins';
import { v1Routes } from '@/routes';

import { RATE_LIMIT_MAX, RATE_LIMIT_WINDOW, REDACTED_LOG_PATHS } from './app.constants';

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: env.LOG_LEVEL,
      transport: env.NODE_ENV === 'development' ? { target: 'pino-pretty' } : undefined,
      redact: REDACTED_LOG_PATHS,
    },
    genReqId: () => randomUUID(),
  });

  await app.register(helmet);
  await app.register(cors, { origin: env.CORS_ORIGINS, credentials: true });
  await app.register(cookie, { secret: env.SESSION_SECRET });
  await app.register(rateLimit, { max: RATE_LIMIT_MAX, timeWindow: RATE_LIMIT_WINDOW });

  registerJudgePlugin(app);

  registerErrorHandler(app);

  await app.register(v1Routes, { prefix: API_VERSION_PREFIX });

  return app;
}
