import { createAuditLogRecord, findAuditLogs } from '../repositories/audit.repository';

interface CreateAuditLogInput {
  actorId: string;
  action: string;
  targetType: string;
  targetId?: string;
  metadata?: Record<string, string | number | boolean | null>;
  ipAddress?: string;
}

export async function createAuditLog(
  input: CreateAuditLogInput,
  db?: Parameters<typeof createAuditLogRecord>[1],
) {
  return createAuditLogRecord(input, db);
}

interface ListAuditLogsInput {
  page: number;
  limit: number;
  action?: string;
  targetType?: string;
}

export async function listAuditLogs(input: ListAuditLogsInput) {
  const { logs, total } = await findAuditLogs(input);

  return {
    data: logs,
    pagination: {
      page: input.page,
      limit: input.limit,
      total,
      totalPages: Math.ceil(total / input.limit),
    },
  };
}
