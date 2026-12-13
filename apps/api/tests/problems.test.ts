import { randomUUID } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { prisma } from '@pundit/db';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { createTestStudentDetails } from './helpers/registration';

describe('Problems API', () => {
  let app: FastifyInstance;
  const password = 'StrongPassword123';
  const emails: string[] = [];
  const userIds: string[] = [];

  async function createUser(isSuperAdmin = false) {
    const email = `problems-${randomUUID()}@nitap.ac.in`;
    emails.push(email);

    const registration = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password,
        fullName: 'Problem Test User',
        ...createTestStudentDetails(),
      },
    });

    if (registration.statusCode !== 201) {
      throw new Error(
        `Could not register problem test user (${registration.statusCode}): ${registration.body}`,
      );
    }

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

  function createProblemPayload() {
    const slug = `two-sum-${randomUUID()}`;

    return {
      title: 'Two Sum',
      slug,
      description: 'Return indices of two numbers that add up to the target.',
      difficulty: 'EASY',
      examples: [{ input: '[2,7,11,15], 9', output: '[0,1]' }],
      testCases: [{ input: '[2,7,11,15], 9', expectedOutput: '[0,1]' }],
      tags: ['Array', 'Hash Table'],
    };
  }

  beforeAll(async () => {
    app = await buildApp();
  });

  afterEach(async () => {
    if (userIds.length > 0) {
      await prisma.problem.deleteMany({
        where: { createdById: { in: userIds } },
      });

      await prisma.auditLog.deleteMany({
        where: { actorId: { in: userIds } },
      });

      await prisma.user.deleteMany({
        where: { id: { in: userIds } },
      });
    }

    emails.length = 0;
    userIds.length = 0;
  });

  afterAll(async () => {
    await app.close();
  });

  it('allows public users to list published problems', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/problems',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data).toBeInstanceOf(Array);
    expect(response.json().meta.pagination).toBeDefined();
  });

  it('rejects unauthenticated problem creation', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/problems',
      payload: createProblemPayload(),
    });

    expect(response.statusCode).toBe(401);
  });

  it('rejects problem creation by a non-admin user', async () => {
    const user = await createUser();

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/problems',
      headers: { cookie: user.cookie },
      payload: createProblemPayload(),
    });

    expect(response.statusCode).toBe(403);
  });

  it('allows Super Admin to create and publish a problem', async () => {
    const admin = await createUser(true);
    const payload = createProblemPayload();

    const createResponse = await app.inject({
      method: 'POST',
      url: '/api/v1/problems',
      headers: { cookie: admin.cookie },
      payload,
    });

    expect(createResponse.statusCode).toBe(200);
    expect(createResponse.json().data.title).toBe(payload.title);
    expect(createResponse.json().data.testCases).toHaveLength(1);

    const problemId = createResponse.json().data.id;

    const publishResponse = await app.inject({
      method: 'PATCH',
      url: `/api/v1/problems/${problemId}`,
      headers: { cookie: admin.cookie },
      payload: { status: 'PUBLISHED' },
    });

    expect(publishResponse.statusCode).toBe(200);
    expect(publishResponse.json().data.status).toBe('PUBLISHED');

    const publicResponse = await app.inject({
      method: 'GET',
      url: `/api/v1/problems/${payload.slug}`,
    });

    expect(publicResponse.statusCode).toBe(200);
    expect(publicResponse.json().data.slug).toBe(payload.slug);
    expect(publicResponse.json().data).not.toHaveProperty('testCases');

    const auditLog = await prisma.auditLog.findFirst({
      where: {
        actorId: admin.userId,
        action: 'PROBLEM_CREATED',
        targetId: problemId,
      },
    });

    expect(auditLog).not.toBeNull();
  });

  it('rejects invalid problem IDs', async () => {
    const admin = await createUser(true);

    const response = await app.inject({
      method: 'PATCH',
      url: '/api/v1/problems/invalid-id',
      headers: { cookie: admin.cookie },
      payload: { title: 'Updated title' },
    });

    expect(response.statusCode).toBe(422);
  });
});
