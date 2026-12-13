import { randomUUID } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { prisma } from '@pundit/db';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { createTestStudentDetails } from './helpers/registration';

describe('User Management API', () => {
  let app: FastifyInstance;
  const password = 'StrongPassword123';
  const emails: string[] = [];
  const userIds: string[] = [];

  async function createUser(isSuperAdmin = false) {
    const email = `users-${randomUUID()}@nitap.ac.in`;
    emails.push(email);
    const studentDetails = createTestStudentDetails();

    await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: { email, password, fullName: 'Test User', ...studentDetails },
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

    return { cookie, userId: user.id, email, studentDetails };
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

  it('rejects unauthenticated user management access', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/users',
    });

    expect(response.statusCode).toBe(401);
  });

  it('rejects non-super-admin user management access', async () => {
    const { cookie } = await createUser();

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/users',
      headers: { cookie },
    });

    expect(response.statusCode).toBe(403);
  });

  it('allows Super Admin to list and search users', async () => {
    const admin = await createUser(true);
    const target = await createUser();

    const response = await app.inject({
      method: 'GET',
      url: `/api/v1/users?search=${encodeURIComponent(target.studentDetails.rollNumber)}`,
      headers: { cookie: admin.cookie },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data).toHaveLength(1);
    expect(response.json().data[0].email).toBe(target.email);
    expect(response.json().data[0].rollNumber).toBe(target.studentDetails.rollNumber);
    expect(response.json().data[0].branch).toBe(target.studentDetails.branch);
    expect(response.json().data[0].year).toBe(target.studentDetails.year);
    expect(response.json().meta.pagination.total).toBe(1);
  });

  it('allows Super Admin to get user details', async () => {
    const admin = await createUser(true);
    const target = await createUser();

    const response = await app.inject({
      method: 'GET',
      url: `/api/v1/users/${target.userId}`,
      headers: { cookie: admin.cookie },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data.id).toBe(target.userId);
    expect(response.json().data.email).toBe(target.email);
    expect(response.json().data.rollNumber).toBe(target.studentDetails.rollNumber);
    expect(response.json().data.branch).toBe(target.studentDetails.branch);
    expect(response.json().data.year).toBe(target.studentDetails.year);
    expect(response.json().data).not.toHaveProperty('passwordHash');
  });

  it('allows Super Admin to update a user and creates an audit log', async () => {
    const admin = await createUser(true);
    const target = await createUser();

    const response = await app.inject({
      method: 'PATCH',
      url: `/api/v1/users/${target.userId}`,
      headers: { cookie: admin.cookie },
      payload: { fullName: 'Updated Test User' },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data.fullName).toBe('Updated Test User');

    const auditLog = await prisma.auditLog.findFirst({
      where: {
        actorId: admin.userId,
        action: 'user.updated',
        targetId: target.userId,
      },
    });

    expect(auditLog).not.toBeNull();
  });

  it('rejects an empty profile update', async () => {
    const admin = await createUser(true);
    const target = await createUser();

    const response = await app.inject({
      method: 'PATCH',
      url: `/api/v1/users/${target.userId}`,
      headers: { cookie: admin.cookie },
      payload: {},
    });

    expect(response.statusCode).toBe(422);
  });

  it('allows Super Admin to change user status and creates an audit log', async () => {
    const admin = await createUser(true);
    const target = await createUser();

    const response = await app.inject({
      method: 'PATCH',
      url: `/api/v1/users/${target.userId}/status`,
      headers: { cookie: admin.cookie },
      payload: { status: 'SUSPENDED' },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data.status).toBe('SUSPENDED');

    const auditLog = await prisma.auditLog.findFirst({
      where: {
        actorId: admin.userId,
        action: 'user.status.changed',
        targetId: target.userId,
      },
    });

    expect(auditLog).not.toBeNull();
  });

  it('rejects an invalid user ID', async () => {
    const admin = await createUser(true);

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/users/invalid-id',
      headers: { cookie: admin.cookie },
    });

    expect(response.statusCode).toBe(422);
  });

  it('rejects an invalid account status', async () => {
    const admin = await createUser(true);
    const target = await createUser();

    const response = await app.inject({
      method: 'PATCH',
      url: `/api/v1/users/${target.userId}/status`,
      headers: { cookie: admin.cookie },
      payload: { status: 'INVALID' },
    });

    expect(response.statusCode).toBe(422);
  });

  it('prevents Super Admin from suspending their own account', async () => {
    const admin = await createUser(true);

    const response = await app.inject({
      method: 'PATCH',
      url: `/api/v1/users/${admin.userId}/status`,
      headers: { cookie: admin.cookie },
      payload: { status: 'SUSPENDED' },
    });

    expect(response.statusCode).toBe(403);
  });
});
