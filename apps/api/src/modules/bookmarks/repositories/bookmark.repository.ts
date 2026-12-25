import { prisma } from '@pundit/db';

export async function findPublishedProblem(problemId: string) {
  return prisma.problem.findFirst({
    where: { id: problemId, status: 'PUBLISHED' },
    select: { id: true },
  });
}

export async function createBookmark(userId: string, problemId: string) {
  return prisma.userBookmark.upsert({
    where: {
      userId_problemId: { userId, problemId },
    },
    create: { userId, problemId },
    update: { userId },
  });
}

export async function deleteBookmark(
  userId: string,
  problemId: string,
): Promise<{ count: number }> {
  return prisma.userBookmark.deleteMany({
    where: { userId, problemId },
  });
}

export async function findUserBookmarks(userId: string, input: { page: number; limit: number }) {
  const where = { userId, problem: { status: 'PUBLISHED' as const } };

  const [bookmarks, total] = await prisma.$transaction([
    prisma.userBookmark.findMany({
      where,
      include: {
        problem: {
          include: {
            examples: { orderBy: [{ order: 'asc' }, { createdAt: 'asc' }, { id: 'asc' }] },
            tags: { include: { tag: true } },
          },
        },
      },
      orderBy: [{ createdAt: 'desc' }, { problemId: 'asc' }],
      skip: (input.page - 1) * input.limit,
      take: input.limit,
    }),
    prisma.userBookmark.count({ where }),
  ]);

  return { bookmarks, total };
}
