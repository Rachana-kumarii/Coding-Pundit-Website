import { randomUUID } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { prisma } from '@pundit/db';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { createTestStudentDetails } from './helpers/registration';

describe('Dashboard API', () => {
  let app: FastifyInstance;
  const userIds: string[] = [];

  async function createUser() {
    const email = `dashboard-${randomUUID()}@nitap.ac.in`;

    const registration = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password: 'StrongPassword123',
        fullName: 'Dashboard Test User',
        ...createTestStudentDetails(),
      },
    });

    if (registration.statusCode !== 201) {
      throw new Error(
        `Could not register dashboard test user (${registration.statusCode}): ${registration.body}`,
      );
    }

    const user = await prisma.user.update({
      where: { email },
      data: { status: 'ACTIVE' },
    });

    userIds.push(user.id);

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email, password: 'StrongPassword123' },
    });

    const cookies = response.headers['set-cookie'];
    const cookie = (Array.isArray(cookies) ? cookies : [cookies])
      .find((value) => value?.startsWith('pundit_access='))
      ?.split(';')[0];

    if (!cookie) throw new Error('Access cookie missing');

    return { cookie, userId: user.id };
  }

  beforeAll(async () => {
    app = await buildApp();
  });

  afterEach(async () => {
    await prisma.submission.deleteMany({
      where: { userId: { in: userIds } },
    });
    await prisma.auditLog.deleteMany({
      where: { actorId: { in: userIds } },
    });
    await prisma.user.deleteMany({
      where: { id: { in: userIds } },
    });

    userIds.length = 0;
  });

  afterAll(async () => {
    await app.close();
  });

  it('rejects unauthenticated dashboard access', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/dashboard',
    });

    expect(response.statusCode).toBe(401);
  });

  it('returns dashboard statistics and recent submissions for the authenticated user', async () => {
    const user = await createUser();

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/dashboard',
      headers: { cookie: user.cookie },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data.stats).toMatchObject({
      totalSubmissions: 0,
      acceptedSubmissions: 0,
      solvedProblems: 0,
      acceptanceRate: 0,
      languageStats: [],
    });
    expect(response.json().data.recentSubmissions).toEqual([]);
  });
});
