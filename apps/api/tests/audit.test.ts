import { randomUUID } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { prisma } from '@pundit/db';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { createTestStudentDetails } from './helpers/registration';

describe('Audit Logs API', () => {
  let app: FastifyInstance;
  const password = 'StrongPassword123';
  const emails: string[] = [];
  const userIds: string[] = [];

  async function createUser(isSuperAdmin = false) {
    const email = `audit-${randomUUID()}@nitap.ac.in`;
    emails.push(email);
    const studentDetails = createTestStudentDetails();

    await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: { email, password, fullName: 'Audit Test User', ...studentDetails },
    });

    const user = await prisma.user.update({
      where: { email },
      data: { status: 'ACTIVE', isSuperAdmin },
    });

    userIds.push(user.id);

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email, password },
    });

    const cookieHeader = response.headers['set-cookie'];
    const cookies = Array.isArray(cookieHeader) ? cookieHeader : [cookieHeader];
    const cookie = cookies.find((value) => value?.startsWith('pundit_access='))?.split(';')[0];

    if (!cookie) throw new Error('Access cookie missing');

    return { cookie, userId: user.id };
  }

  beforeAll(async () => {
    app = await buildApp();
  });

  afterEach(async () => {
    await prisma.auditLog.deleteMany({
      where: { actorId: { in: userIds } },
    });
    await prisma.user.deleteMany({
      where: { email: { in: emails } },
    });

    emails.length = 0;
    userIds.length = 0;
  });

  afterAll(async () => {
    await app.close();
  });

  it('rejects unauthenticated audit log access', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/audit-logs',
    });

    expect(response.statusCode).toBe(401);
  });

  it('rejects non-super-admin audit log access', async () => {
    const { cookie } = await createUser();

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/audit-logs',
      headers: { cookie },
    });

    expect(response.statusCode).toBe(403);
  });

  it('allows Super Admin to filter and paginate audit logs', async () => {
    const { cookie, userId } = await createUser(true);

    await prisma.auditLog.createMany({
      data: [
        {
          actorId: userId,
          action: 'test.audit.read',
          targetType: 'test-target',
          targetId: randomUUID(),
        },
        {
          actorId: userId,
          action: 'test.audit.read',
          targetType: 'test-target',
          targetId: randomUUID(),
        },
      ],
    });

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/audit-logs?action=test.audit.read&targetType=test-target&page=1&limit=1',
      headers: { cookie },
    });

    expect(response.statusCode).toBe(200);

    const result = response.json().data;

    expect(result.data).toHaveLength(1);
    expect(result.data[0].action).toBe('test.audit.read');
    expect(result.pagination).toEqual({
      page: 1,
      limit: 1,
      total: 2,
      totalPages: 2,
    });
  });
});
