import { randomUUID } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { prisma } from '@pundit/db';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';
import { requirePermission } from '@/lib/auth/authorization';
import { createRole } from '@/modules/roles/services/role.service';
import { createTestStudentDetails } from './helpers/registration';

describe('Role Management API', () => {
  let app: FastifyInstance;
  const password = 'StrongPassword123';
  const emails: string[] = [];
  const slugs: string[] = [];

  function email() {
    const value = `rbac-${randomUUID()}@nitap.ac.in`;
    emails.push(value);
    return value;
  }

  async function createUser(isSuperAdmin = false) {
    const userEmail = email();
    const studentDetails = createTestStudentDetails();

    await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: { email: userEmail, password, fullName: 'RBAC Test User', ...studentDetails },
    });

    const user = await prisma.user.update({
      where: { email: userEmail },
      data: { status: 'ACTIVE', isSuperAdmin },
    });

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email: userEmail, password },
    });

    const cookie = response.headers['set-cookie'];
    const cookies = Array.isArray(cookie) ? cookie : [cookie];
    const accessCookie = cookies
      .find((value) => value?.startsWith('pundit_access='))
      ?.split(';')[0];

    if (!accessCookie) throw new Error('Access cookie missing');

    return { cookie: accessCookie, userId: user.id };
  }

  beforeAll(async () => {
    app = await buildApp();

    app.get('/__test/permissions/content-read', async (request) => {
      await requirePermission(request, 'content:read');
      return { allowed: true };
    });
  });

  afterEach(async () => {
    await prisma.user.deleteMany({ where: { email: { in: emails } } });
    await prisma.role.deleteMany({ where: { slug: { in: slugs } } });
    emails.length = 0;
    slugs.length = 0;
  });

  afterAll(async () => {
    await app.close();
  });

  it('rejects unauthenticated role access', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/roles',
    });

    expect(response.statusCode).toBe(401);
  });

  it('rejects non-super-admin role access', async () => {
    const { cookie } = await createUser();

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/roles',
      headers: { cookie },
    });

    expect(response.statusCode).toBe(403);
  });

  it('allows Super Admin to list roles', async () => {
    const { cookie } = await createUser(true);

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/roles',
      headers: { cookie },
    });

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.json().data)).toBe(true);
  });

  it('allows Super Admin to create a role', async () => {
    const { cookie } = await createUser(true);
    const slug = `test-role-${randomUUID()}`;
    slugs.push(slug);

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/roles',
      headers: { cookie },
      payload: {
        slug,
        name: 'Test Role',
        permissions: ['content:read'],
      },
    });

    expect(response.statusCode).toBe(201);
    expect(response.json().data.slug).toBe(slug);

    const auditLog = await prisma.auditLog.findFirst({
      where: {
        action: 'role.created',
        targetType: 'role',
        targetId: response.json().data.id,
      },
    });

    expect(auditLog).not.toBeNull();
    expect(auditLog?.metadata).toEqual({ slug });
  });
  it('allows Super Admin to update a role', async () => {
    const { cookie } = await createUser(true);
    const slug = `update-role-${randomUUID()}`;
    slugs.push(slug);

    const role = await prisma.role.create({
      data: { slug, name: 'Original Role' },
    });

    const response = await app.inject({
      method: 'PATCH',
      url: `/api/v1/roles/${role.id}`,
      headers: { cookie },
      payload: { name: 'Updated Role' },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data.name).toBe('Updated Role');

    const auditLogs = await prisma.auditLog.count({
      where: { action: 'role.updated', targetId: role.id },
    });

    expect(auditLogs).toBe(1);
  });

  it('allows Super Admin to delete an unused role', async () => {
    const { cookie } = await createUser(true);
    const slug = `delete-role-${randomUUID()}`;
    slugs.push(slug);

    const role = await prisma.role.create({
      data: { slug, name: 'Delete Test Role' },
    });

    const response = await app.inject({
      method: 'DELETE',
      url: `/api/v1/roles/${role.id}`,
      headers: { cookie },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data.deleted).toBe(true);

    const auditLogs = await prisma.auditLog.count({
      where: { action: 'role.deleted', targetId: role.id },
    });

    expect(auditLogs).toBe(1);
  });

  it('allows Super Admin to assign roles to a user', async () => {
    const admin = await createUser(true);
    const target = await createUser();
    const slug = `assign-role-${randomUUID()}`;
    slugs.push(slug);

    const role = await prisma.role.create({
      data: { slug, name: 'Assignment Test Role' },
    });

    const response = await app.inject({
      method: 'PUT',
      url: `/api/v1/roles/users/${target.userId}`,
      headers: { cookie: admin.cookie },
      payload: { roleIds: [role.id] },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data).toHaveLength(1);
    expect(response.json().data[0].roleId).toBe(role.id);

    const auditLogs = await prisma.auditLog.count({
      where: {
        actorId: admin.userId,
        action: 'user.roles.replaced',
        targetId: target.userId,
      },
    });

    expect(auditLogs).toBe(1);
  });

  it('rejects assigning an unknown role ID', async () => {
    const admin = await createUser(true);
    const target = await createUser();

    const response = await app.inject({
      method: 'PUT',
      url: `/api/v1/roles/users/${target.userId}`,
      headers: { cookie: admin.cookie },
      payload: { roleIds: [randomUUID()] },
    });

    expect(response.statusCode).toBe(404);

    const assignments = await prisma.userRole.findMany({
      where: { userId: target.userId },
    });
    expect(assignments).toHaveLength(0);
  });

  it('prevents Super Admin from updating a system role', async () => {
    const { cookie } = await createUser(true);
    const slug = `system-role-${randomUUID()}`;
    slugs.push(slug);

    const role = await prisma.role.create({
      data: { slug, name: 'System Role', isSystem: true },
    });

    const response = await app.inject({
      method: 'PATCH',
      url: `/api/v1/roles/${role.id}`,
      headers: { cookie },
      payload: { name: 'Modified System Role' },
    });

    expect(response.statusCode).toBe(403);

    const unchangedRole = await prisma.role.findUnique({
      where: { id: role.id },
    });
    expect(unchangedRole?.name).toBe('System Role');
  });

  it('prevents Super Admin from deleting a system role', async () => {
    const { cookie } = await createUser(true);
    const slug = `system-delete-${randomUUID()}`;
    slugs.push(slug);

    const role = await prisma.role.create({
      data: { slug, name: 'Protected System Role', isSystem: true },
    });

    const response = await app.inject({
      method: 'DELETE',
      url: `/api/v1/roles/${role.id}`,
      headers: { cookie },
    });

    expect(response.statusCode).toBe(403);

    const existingRole = await prisma.role.findUnique({
      where: { id: role.id },
    });
    expect(existingRole).not.toBeNull();
  });

  it('prevents deleting a role assigned to users', async () => {
    const admin = await createUser(true);
    const target = await createUser();
    const slug = `assigned-role-${randomUUID()}`;
    slugs.push(slug);

    const role = await prisma.role.create({
      data: { slug, name: 'Assigned Role' },
    });

    await prisma.userRole.create({
      data: {
        userId: target.userId,
        roleId: role.id,
        assignedById: admin.userId,
      },
    });

    const response = await app.inject({
      method: 'DELETE',
      url: `/api/v1/roles/${role.id}`,
      headers: { cookie: admin.cookie },
    });

    expect(response.statusCode).toBe(409);

    const existingRole = await prisma.role.findUnique({
      where: { id: role.id },
    });
    expect(existingRole).not.toBeNull();
  });

  it('rejects an invalid role ID', async () => {
    const { cookie } = await createUser(true);

    const response = await app.inject({
      method: 'PATCH',
      url: '/api/v1/roles/invalid-id',
      headers: { cookie },
      payload: { name: 'Invalid Role' },
    });

    expect(response.statusCode).toBe(422);
  });

  it('rejects an invalid user ID in role assignment', async () => {
    const { cookie } = await createUser(true);

    const response = await app.inject({
      method: 'PUT',
      url: '/api/v1/roles/users/invalid-id',
      headers: { cookie },
      payload: { roleIds: [] },
    });

    expect(response.statusCode).toBe(422);
  });

  it('rolls back role creation when audit logging fails', async () => {
    const slug = `rollback-role-${randomUUID()}`;
    slugs.push(slug);

    await expect(
      createRole(
        {
          slug,
          name: 'Rollback Test Role',
          permissions: ['content:read'],
        },
        randomUUID(),
      ),
    ).rejects.toThrow();

    const role = await prisma.role.findUnique({ where: { slug } });
    expect(role).toBeNull();
  });
});
