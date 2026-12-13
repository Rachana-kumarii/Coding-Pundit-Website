import type { FastifyInstance } from 'fastify';

import { requireSuperAdmin } from '@/lib/auth/authorization';
import { ok } from '@/lib/http';
import { ValidationError } from '@/lib/errors';

import { listAuditLogs } from '../services/audit.service';

export async function auditController(app: FastifyInstance): Promise<void> {
  app.get('/audit-logs', async (request) => {
    await requireSuperAdmin(request);

    const query = request.query as {
      page?: string;
      limit?: string;
      action?: string;
      targetType?: string;
    };

    const page = Number(query.page ?? 1);
    const limit = Number(query.limit ?? 20);

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      throw new ValidationError([
        {
          field: 'page/limit',
          message: 'Page must be positive and limit must be between 1 and 100',
        },
      ]);
    }

    return ok(
      await listAuditLogs({
        page,
        limit,
        action: query.action,
        targetType: query.targetType,
      }),
    );
  });
}
