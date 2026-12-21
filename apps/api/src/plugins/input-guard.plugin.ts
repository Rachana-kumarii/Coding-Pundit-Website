import type { FastifyInstance } from 'fastify';

import { ValidationError } from '@/lib/errors';

const NUL_CHARACTER = '\u0000';

function findNulCharacterPath(input: unknown): string | null {
  const pending = [{ path: '', value: input }];

  for (let item = pending.pop(); item; item = pending.pop()) {
    const { path, value } = item;

    if (typeof value === 'string' && value.includes(NUL_CHARACTER)) return path;

    if (typeof value === 'object' && value !== null) {
      for (const [key, child] of Object.entries(value)) {
        pending.push({ path: path ? `${path}.${key}` : key, value: child });
      }
    }
  }

  return null;
}

export function registerInputGuard(app: FastifyInstance): void {
  app.addHook('preValidation', async (request) => {
    for (const input of [request.params, request.query, request.body]) {
      const field = findNulCharacterPath(input);

      if (field !== null) {
        throw new ValidationError([
          { field, message: 'This contains a hidden character that cannot be used' },
        ]);
      }
    }
  });
}
