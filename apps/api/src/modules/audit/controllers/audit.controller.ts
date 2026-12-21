import { paginationQuerySchema } from '@pundit/contracts';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';

import { requireSuperAdmin } from '@/lib/auth/authorization';
import { ok } from '@/lib/http';

import { listAuditLogs } from '../services/audit.service';

const auditLogQuerySchema = paginationQuerySchema.extend({
  action: z.string().optional(),
  targetType: z.string().optional(),
});

export async function auditController(app: FastifyInstance): Promise<void> {
  app.get('/audit-logs', async (request) => {
    await requireSuperAdmin(request);

    const query = auditLogQuerySchema.parse(request.query);

    return ok(await listAuditLogs(query));
  });
}
