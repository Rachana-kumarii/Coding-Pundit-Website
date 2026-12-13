import { prisma } from '@pundit/db';
import type { PrismaClient, AccountStatus } from '@pundit/db';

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
            { fullName: { contains: input.search, mode: 'insensitive' as const } },
            { email: { contains: input.search, mode: 'insensitive' as const } },
            { rollNumber: { contains: input.search, mode: 'insensitive' as const } },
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
      orderBy: { createdAt: 'desc' },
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
  status: AccountStatus,
  db: UserDbClient = prisma,
) {
  return db.user.update({
    where: { id },
    data: { status },
    include: userInclude,
  });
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
