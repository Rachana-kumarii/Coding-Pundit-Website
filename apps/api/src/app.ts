import { randomUUID } from 'node:crypto';

import cookie from '@fastify/cookie';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import Fastify, { type FastifyInstance } from 'fastify';

import { env } from '@/config';
import { API_VERSION_PREFIX } from '@/lib/http';
import {
  registerErrorHandler,
  registerInputGuard,
  registerJudgePlugin,
  registerRateLimit,
  sendRequestError,
} from '@/plugins';
import { v1Routes } from '@/routes';

import { MAX_ROUTE_PARAM_LENGTH, REDACTED_LOG_PATHS } from './app.constants';

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: env.LOG_LEVEL,
      transport: env.NODE_ENV === 'development' ? { target: 'pino-pretty' } : undefined,
      redact: REDACTED_LOG_PATHS,
    },
    genReqId: () => randomUUID(),
    frameworkErrors: sendRequestError,
    routerOptions: { maxParamLength: MAX_ROUTE_PARAM_LENGTH },
  });

  await app.register(helmet);
  await app.register(cors, { origin: env.CORS_ORIGINS, credentials: true });
  await app.register(cookie, { secret: env.SESSION_SECRET });
  await registerRateLimit(app);

  registerJudgePlugin(app);

  registerErrorHandler(app);

  registerInputGuard(app);

  await app.register(v1Routes, { prefix: API_VERSION_PREFIX });

  return app;
}
