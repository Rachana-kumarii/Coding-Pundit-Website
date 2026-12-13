import type { FastifyInstance } from 'fastify';

import { env } from '@/config';
import { createExecutionProvider } from '@/modules/judge';

declare module 'fastify' {
  interface FastifyInstance {
    executionProvider: ReturnType<typeof createExecutionProvider>;
  }
}

export function registerJudgePlugin(app: FastifyInstance): void {
  app.decorate('executionProvider', createExecutionProvider(env));
}
