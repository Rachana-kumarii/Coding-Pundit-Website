import { prisma } from '@pundit/db';
import type { BranchCode as DbBranchCode } from '@pundit/db';

const userInclude = {
  roles: {
    include: {
      role: {
        include: { permissions: true },
      },
    },
  },
} as const;

const sessionInclude = {
  user: {
    include: userInclude,
  },
} as const;

export async function findAuthUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    include: userInclude,
  });
}

export async function createAuthUser(data: {
  email: string;
  passwordHash: string;
  fullName: string;
  rollNumber: string;
  branch: DbBranchCode;
  year: number;
}) {
  return prisma.user.create({
    data,
    include: userInclude,
  });
}

export async function createAuthSession(data: {
  id: string;
  tokenHash: string;
  userId: string;
  expiresAt: Date;
  ipAddress?: string;
  userAgent?: string;
}) {
  return prisma.session.create({ data });
}

export async function findAuthSessionByTokenHash(tokenHash: string) {
  return prisma.session.findUnique({
    where: { tokenHash },
    include: sessionInclude,
  });
}

export async function findActiveAuthSessionById(id: string, userId: string) {
  return prisma.session.findFirst({
    where: { id, userId, expiresAt: { gt: new Date() } },
    include: sessionInclude,
  });
}

export async function deleteAuthSession(id: string): Promise<{ count: number }> {
  return prisma.session.deleteMany({ where: { id } });
}

export async function rotateAuthSession(
  id: string,
  currentTokenHash: string,
  data: {
    tokenHash: string;
    expiresAt: Date;
    lastActiveAt: Date;
    ipAddress?: string;
    userAgent?: string;
  },
): Promise<boolean> {
  const rotated = await prisma.session.updateMany({
    where: { id, tokenHash: currentTokenHash },
    data,
  });

  return rotated.count === 1;
}

export async function deleteAuthSessionsByTokenHash(tokenHash: string): Promise<{ count: number }> {
  return prisma.session.deleteMany({
    where: { tokenHash },
  });
}
