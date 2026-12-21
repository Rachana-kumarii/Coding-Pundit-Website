import { prisma } from '@pundit/db';
import type { PrismaClient, AccountStatus } from '@pundit/db';
import { containsText } from '@/lib/search';

type UserDbClient = PrismaClient | Parameters<Parameters<PrismaClient['$transaction']>[0]>[0];

const userInclude = {
  roles: {
    include: {
      role: {
        include: { permissions: true },
      },
    },
  },
} as const;

interface ListUsersInput {
  page: number;
  limit: number;
  search?: string;
  status?: AccountStatus;
}

export async function findUsers(input: ListUsersInput) {
  const where = {
    ...(input.status ? { status: input.status } : {}),
    ...(input.search
      ? {
          OR: [
            { fullName: containsText(input.search) },
            { email: containsText(input.search) },
            { rollNumber: containsText(input.search) },
          ],
        }
      : {}),
  };

  const [users, total] = await prisma.$transaction([
    prisma.user.findMany({
      where,
      include: userInclude,
      skip: (input.page - 1) * input.limit,
      take: input.limit,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    }),
    prisma.user.count({ where }),
  ]);

  return { users, total };
}

export async function findUserById(id: string, db: UserDbClient = prisma) {
  return db.user.findUnique({
    where: { id },
    include: userInclude,
  });
}

export async function updateUserById(
  id: string,
  data: { fullName?: string; avatarUrl?: string | null },
  db: UserDbClient = prisma,
) {
  return db.user.update({
    where: { id },
    data,
    include: userInclude,
  });
}

export async function updateUserStatusById(
  id: string,
  data: { status: AccountStatus; approvedAt?: Date; approvedById?: string },
  db: UserDbClient = prisma,
) {
  return db.user.update({
    where: { id },
    data,
    include: userInclude,
  });
}

export async function lockUserAndSuperAdmins(id: string, db: UserDbClient): Promise<void> {
  await db.$queryRaw`SELECT "id" FROM "users" WHERE "id" = ${id}::uuid OR "isSuperAdmin" ORDER BY "id" FOR NO KEY UPDATE`;
}

export async function countActiveSuperAdmins(db: UserDbClient = prisma) {
  return db.user.count({
    where: {
      isSuperAdmin: true,
      status: 'ACTIVE',
    },
  });
}

export async function withUserTransaction<T>(
  callback: (tx: Parameters<Parameters<PrismaClient['$transaction']>[0]>[0]) => Promise<T>,
): Promise<T> {
  return prisma.$transaction((tx) => callback(tx));
}
