import 'dotenv/config';

import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/client/client';

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required');
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    }),
  });

  const rl = createInterface({ input: stdin, output: stdout });

  try {
    const email = (await rl.question('Enter the registered account email: ')).trim().toLowerCase();

    if (!email) throw new Error('Email is required');

    const confirmation = await rl.question(
      `Type PROMOTE ${email} to make this account Super Admin: `,
    );

    if (confirmation !== `PROMOTE ${email}`) {
      throw new Error('Confirmation did not match. No changes made.');
    }

    await prisma.$transaction(async (tx) => {
      const existingSuperAdmins = await tx.user.count({
        where: { isSuperAdmin: true },
      });

      if (existingSuperAdmins > 0) {
        throw new Error('A Super Admin already exists. Bootstrap blocked.');
      }

      const user = await tx.user.findUnique({ where: { email } });

      if (!user) throw new Error('Account not found.');

      if (user.status === 'REJECTED' || user.status === 'SUSPENDED') {
        throw new Error(`Cannot promote an account with status ${user.status}.`);
      }

      const updated = await tx.user.update({
        where: { id: user.id },
        data: {
          isSuperAdmin: true,
          status: 'ACTIVE',
          approvedAt: new Date(),
          approvedById: null,
        },
      });

      await tx.auditLog.create({
        data: {
          actorId: updated.id,
          action: 'user.super_admin.bootstrapped',
          targetType: 'user',
          targetId: updated.id,
          metadata: { email: updated.email },
        },
      });
    });

    process.stdout.write('Super Admin bootstrap completed successfully.\n');
  } finally {
    rl.close();
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error('Bootstrap failed:', error);
  process.exitCode = 1;
});
