import { prisma } from '@pundit/db';
import type { PrismaClient } from '@pundit/db';

type AuditDbClient = PrismaClient | Parameters<Parameters<PrismaClient['$transaction']>[0]>[0];

interface CreateAuditLogRecord {
  actorId: string;
  action: string;
  targetType: string;
  targetId?: string;
  metadata?: Record<string, string | number | boolean | null>;
  ipAddress?: string;
}

interface ListAuditLogsQuery {
  page: number;
  limit: number;
  action?: string;
  targetType?: string;
}

export async function createAuditLogRecord(
  input: CreateAuditLogRecord,
  db: AuditDbClient = prisma,
) {
  return db.auditLog.create({
    data: {
      actorId: input.actorId,
      action: input.action,
      targetType: input.targetType,
      targetId: input.targetId,
      metadata: input.metadata,
      ipAddress: input.ipAddress,
    },
  });
}

export async function findAuditLogs(input: ListAuditLogsQuery) {
  const where = {
    ...(input.action ? { action: input.action } : {}),
    ...(input.targetType ? { targetType: input.targetType } : {}),
  };

  const [logs, total] = await prisma.$transaction([
    prisma.auditLog.findMany({
      where,
      skip: (input.page - 1) * input.limit,
      take: input.limit,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    }),
    prisma.auditLog.count({ where }),
  ]);

  return { logs, total };
}
