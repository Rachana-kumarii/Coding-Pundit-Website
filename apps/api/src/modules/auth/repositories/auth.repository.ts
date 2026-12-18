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

export async function createPasswordResetToken(data: {
  tokenHash: string;
  userId: string;
  expiresAt: Date;
}) {
  return prisma.passwordResetToken.create({ data });
}

export async function findPasswordResetTokenByHash(tokenHash: string) {
  return prisma.passwordResetToken.findUnique({
    where: { tokenHash },
    include: {
      user: {
        include: userInclude,
      },
    },
  });
}

export async function resetPasswordWithToken(data: {
  tokenId: string;
  userId: string;
  passwordHash: string;
}) {
  return prisma.$transaction(async (tx) => {
    const consumed = await tx.passwordResetToken.updateMany({
      where: {
        id: data.tokenId,
        userId: data.userId,
        usedAt: null,
        expiresAt: { gt: new Date() },
      },
      data: { usedAt: new Date() },
    });

    if (consumed.count !== 1) {
      return false;
    }

    await tx.user.update({
      where: { id: data.userId },
      data: { passwordHash: data.passwordHash },
    });

    await tx.passwordResetToken.updateMany({
      where: {
        userId: data.userId,
        usedAt: null,
      },
      data: { usedAt: new Date() },
    });

    await tx.session.deleteMany({
      where: { userId: data.userId },
    });

    return true;
  });
}

export async function invalidatePasswordResetTokens(userId: string): Promise<{ count: number }> {
  return prisma.passwordResetToken.updateMany({
    where: { userId, usedAt: null },
    data: { usedAt: new Date() },
  });
}
