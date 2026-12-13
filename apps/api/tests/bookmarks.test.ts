import { randomUUID } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { prisma } from '@pundit/db';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { createTestStudentDetails } from './helpers/registration';

describe('Bookmarks API', () => {
  let app: FastifyInstance;
  const userIds: string[] = [];

  async function createUser(isSuperAdmin = false) {
    const email = `bookmarks-${randomUUID()}@nitap.ac.in`;

    const registration = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password: 'StrongPassword123',
        fullName: 'Bookmark Test User',
        ...createTestStudentDetails(),
      },
    });

    if (registration.statusCode !== 201) {
      throw new Error(
        `Could not register bookmark test user (${registration.statusCode}): ${registration.body}`,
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
      payload: { email, password: 'StrongPassword123' },
    });

    const cookies = response.headers['set-cookie'];
    const cookie = (Array.isArray(cookies) ? cookies : [cookies])
      .find((value) => value?.startsWith('pundit_access='))
      ?.split(';')[0];

    if (!cookie) throw new Error('Access cookie missing');

    return { cookie, userId: user.id };
  }

  async function createProblem(adminCookie: string, status: 'DRAFT' | 'PUBLISHED') {
    const slug = `bookmark-test-${randomUUID()}`;

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/problems',
      headers: { cookie: adminCookie },
      payload: {
        title: 'Bookmark Test Problem',
        slug,
        description: 'Test problem description.',
        difficulty: 'EASY',
        examples: [{ input: '1', output: '1' }],
        testCases: [{ input: '1', expectedOutput: '1' }],
        tags: ['Array'],
      },
    });

    expect(response.statusCode).toBe(200);
    const problemId = response.json().data.id;

    if (status === 'PUBLISHED') {
      const publishResponse = await app.inject({
        method: 'PATCH',
        url: `/api/v1/problems/${problemId}`,
        headers: { cookie: adminCookie },
        payload: { status: 'PUBLISHED' },
      });

      expect(publishResponse.statusCode).toBe(200);
    }

    return problemId as string;
  }

  beforeAll(async () => {
    app = await buildApp();
  });

  afterEach(async () => {
    await prisma.userBookmark.deleteMany({
      where: { userId: { in: userIds } },
    });
    await prisma.problem.deleteMany({
      where: { createdById: { in: userIds } },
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

  it('rejects unauthenticated bookmark requests', async () => {
    const responses = await Promise.all([
      app.inject({ method: 'GET', url: '/api/v1/bookmarks' }),
      app.inject({ method: 'POST', url: `/api/v1/bookmarks/${randomUUID()}` }),
      app.inject({ method: 'DELETE', url: `/api/v1/bookmarks/${randomUUID()}` }),
    ]);

    expect(responses.map((response) => response.statusCode)).toEqual([401, 401, 401]);
  });

  it('allows users to add, list and remove bookmarks', async () => {
    const admin = await createUser(true);
    const problemId = await createProblem(admin.cookie, 'PUBLISHED');

    const addResponse = await app.inject({
      method: 'POST',
      url: `/api/v1/bookmarks/${problemId}`,
      headers: { cookie: admin.cookie },
    });
    expect(addResponse.statusCode).toBe(200);

    const duplicateResponse = await app.inject({
      method: 'POST',
      url: `/api/v1/bookmarks/${problemId}`,
      headers: { cookie: admin.cookie },
    });
    expect(duplicateResponse.statusCode).toBe(200);

    const listResponse = await app.inject({
      method: 'GET',
      url: '/api/v1/bookmarks?page=1&limit=10',
      headers: { cookie: admin.cookie },
    });
    expect(listResponse.statusCode).toBe(200);
    expect(listResponse.json().data).toHaveLength(1);
    expect(listResponse.json().data[0].problem.id).toBe(problemId);

    const deleteResponse = await app.inject({
      method: 'DELETE',
      url: `/api/v1/bookmarks/${problemId}`,
      headers: { cookie: admin.cookie },
    });
    expect(deleteResponse.statusCode).toBe(200);

    const emptyListResponse = await app.inject({
      method: 'GET',
      url: '/api/v1/bookmarks',
      headers: { cookie: admin.cookie },
    });
    expect(emptyListResponse.statusCode).toBe(200);
    expect(emptyListResponse.json().data).toHaveLength(0);
  });

  it('does not allow bookmarking unpublished problems', async () => {
    const admin = await createUser(true);
    const problemId = await createProblem(admin.cookie, 'DRAFT');

    const response = await app.inject({
      method: 'POST',
      url: `/api/v1/bookmarks/${problemId}`,
      headers: { cookie: admin.cookie },
    });

    expect(response.statusCode).toBe(404);
  });

  it('rejects invalid problem IDs', async () => {
    const user = await createUser();

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/bookmarks/invalid-id',
      headers: { cookie: user.cookie },
    });

    expect(response.statusCode).toBe(422);
  });
});
