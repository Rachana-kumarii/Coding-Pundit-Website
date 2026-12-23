import { prisma } from '@pundit/db';
import type { PrismaClient } from '@pundit/db';

type RoleDbClient = PrismaClient | Parameters<Parameters<PrismaClient['$transaction']>[0]>[0];

export async function findAllRoles(db: RoleDbClient = prisma) {
  return db.role.findMany({
    include: { permissions: true, _count: { select: { users: true } } },
    orderBy: { name: 'asc' },
  });
}

export async function findRoleBySlug(slug: string, db: RoleDbClient = prisma) {
  return db.role.findUnique({ where: { slug } });
}

export async function createRoleRecord(
  data: Parameters<PrismaClient['role']['create']>[0]['data'],
  db: RoleDbClient,
) {
  return db.role.create({
    data,
    include: { permissions: true },
  });
}

export async function lockRoles(ids: string[], db: RoleDbClient): Promise<void> {
  await db.$queryRaw`SELECT "id" FROM "roles" WHERE "id" = ANY(${ids}::uuid[]) ORDER BY "id" FOR UPDATE`;
}

export async function lockUserForRoleAssignment(userId: string, db: RoleDbClient): Promise<void> {
  await db.$queryRaw`SELECT "id" FROM "users" WHERE "id" = ${userId}::uuid FOR NO KEY UPDATE`;
}

export async function findRoleById(id: string, db: RoleDbClient) {
  return db.role.findUnique({ where: { id } });
}

export async function deleteRolePermissions(
  roleId: string,
  db: RoleDbClient,
): Promise<{ count: number }> {
  return db.rolePermission.deleteMany({ where: { roleId } });
}

export async function updateRoleRecord(
  id: string,
  data: Parameters<PrismaClient['role']['update']>[0]['data'],
  db: RoleDbClient,
) {
  return db.role.update({
    where: { id },
    data,
    include: { permissions: true },
  });
}

export async function findRoleForDeletion(id: string, db: RoleDbClient) {
  return db.role.findUnique({
    where: { id },
    include: { _count: { select: { users: true } } },
  });
}

export async function deleteRoleRecord(id: string, db: RoleDbClient) {
  return db.role.delete({ where: { id } });
}

export async function findUserForRoleAssignment(userId: string, db: RoleDbClient) {
  return db.user.findUnique({ where: { id: userId } });
}

export async function findRolesByIds(roleIds: string[], db: RoleDbClient) {
  return db.role.findMany({
    where: { id: { in: roleIds } },
    select: { id: true },
  });
}

export async function deleteUserRoleAssignments(
  userId: string,
  db: RoleDbClient,
): Promise<{ count: number }> {
  return db.userRole.deleteMany({ where: { userId } });
}

export async function createUserRoleAssignments(
  userId: string,
  roleIds: string[],
  assignedById: string,
  db: RoleDbClient,
): Promise<{ count: number }> {
  return db.userRole.createMany({
    data: roleIds.map((roleId) => ({
      userId,
      roleId,
      assignedById,
    })),
    skipDuplicates: true,
  });
}

export async function findUserRoleAssignments(userId: string, db: RoleDbClient) {
  return db.userRole.findMany({
    where: { userId },
    include: { role: { include: { permissions: true } } },
  });
}

export async function withRoleTransaction<T>(
  callback: (tx: Parameters<Parameters<PrismaClient['$transaction']>[0]>[0]) => Promise<T>,
): Promise<T> {
  return prisma.$transaction((tx) => callback(tx));
}
