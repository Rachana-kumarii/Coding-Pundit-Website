import { prisma } from '@pundit/db';

export async function createPasswordResetTokenWithinLimit(data: {
  tokenHash: string;
  userId: string;
  expiresAt: Date;
  limit: number;
  since: Date;
}): Promise<{ id: string } | null> {
  return prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT "id" FROM "users" WHERE "id" = ${data.userId}::uuid FOR UPDATE`;

    const recentCount = await tx.passwordResetToken.count({
      where: { userId: data.userId, createdAt: { gt: data.since } },
    });

    if (recentCount >= data.limit) return null;

    return tx.passwordResetToken.create({
      data: { tokenHash: data.tokenHash, userId: data.userId, expiresAt: data.expiresAt },
      select: { id: true },
    });
  });
}

export async function deletePasswordResetToken(id: string): Promise<void> {
  await prisma.passwordResetToken.deleteMany({ where: { id } });
}

export async function findPasswordResetTokenByHash(tokenHash: string) {
  return prisma.passwordResetToken.findUnique({ where: { tokenHash } });
}

export async function resetPasswordWithToken(data: {
  tokenId: string;
  userId: string;
  passwordHash: string;
}) {
  return prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT "id" FROM "users" WHERE "id" = ${data.userId}::uuid FOR UPDATE`;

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
