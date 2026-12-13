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

export async function findAuthUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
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

export async function deleteAuthSession(id: string) {
  return prisma.session.delete({ where: { id } });
}

export async function updateAuthSession(
  id: string,
  data: {
    tokenHash: string;
    expiresAt: Date;
    lastActiveAt: Date;
    ipAddress?: string;
    userAgent?: string;
  },
) {
  return prisma.session.update({
    where: { id },
    data,
  });
}

export async function deleteAuthSessionsByTokenHash(tokenHash: string): Promise<{ count: number }> {
  return prisma.session.deleteMany({
    where: { tokenHash },
  });
}
