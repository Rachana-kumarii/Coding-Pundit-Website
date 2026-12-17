import { prisma } from '@pundit/db';
import type { PrismaClient } from '@pundit/db';

import type {
  CreateProblemInput,
  ProblemAdminListQuery,
  ProblemListQuery,
  UpdateProblemInput,
} from '@pundit/contracts';

type ProblemDbClient = PrismaClient | Parameters<Parameters<PrismaClient['$transaction']>[0]>[0];

const publicProblemInclude = {
  examples: {
    orderBy: { order: 'asc' as const },
  },
  tags: {
    include: { tag: true },
  },
} as const;

const adminProblemInclude = {
  ...publicProblemInclude,
  testCases: {
    orderBy: { order: 'asc' as const },
  },
} as const;

export async function findPublishedProblems(input: ProblemListQuery) {
  const where = {
    status: 'PUBLISHED' as const,
    ...(input.difficulty ? { difficulty: input.difficulty } : {}),
    ...(input.tag ? { tags: { some: { tag: { slug: input.tag } } } } : {}),
    ...(input.search
      ? {
          OR: [
            { title: { contains: input.search, mode: 'insensitive' as const } },
            { description: { contains: input.search, mode: 'insensitive' as const } },
          ],
        }
      : {}),
  };

  const [problems, total] = await prisma.$transaction([
    prisma.problem.findMany({
      where,
      include: publicProblemInclude,
      skip: (input.page - 1) * input.limit,
      take: input.limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.problem.count({ where }),
  ]);

  return { problems, total };
}

export async function findAdminProblems(input: ProblemAdminListQuery) {
  const where = {
    ...(input.status ? { status: input.status } : {}),
    ...(input.difficulty ? { difficulty: input.difficulty } : {}),
    ...(input.tag ? { tags: { some: { tag: { slug: input.tag } } } } : {}),
    ...(input.search
      ? {
          OR: [
            { title: { contains: input.search, mode: 'insensitive' as const } },
            { description: { contains: input.search, mode: 'insensitive' as const } },
          ],
        }
      : {}),
  };

  const [problems, total] = await prisma.$transaction([
    prisma.problem.findMany({
      where,
      include: adminProblemInclude,
      skip: (input.page - 1) * input.limit,
      take: input.limit,
      orderBy: { updatedAt: 'desc' },
    }),
    prisma.problem.count({ where }),
  ]);

  return { problems, total };
}

export async function findPublishedProblemBySlug(slug: string) {
  return prisma.problem.findFirst({
    where: { slug, status: 'PUBLISHED' },
    include: publicProblemInclude,
  });
}

export async function findProblemById(id: string, db: ProblemDbClient = prisma) {
  return db.problem.findUnique({
    where: { id },
    include: adminProblemInclude,
  });
}

export async function findProblemBySlug(slug: string, db: ProblemDbClient = prisma) {
  return db.problem.findUnique({
    where: { slug },
    include: adminProblemInclude,
  });
}

export async function createProblemRecord(
  input: CreateProblemInput,
  createdById: string,
  db: ProblemDbClient = prisma,
) {
  return db.problem.create({
    data: {
      title: input.title,
      slug: input.slug,
      description: input.description,
      constraints: input.constraints,
      difficulty: input.difficulty,
      timeLimitMs: input.timeLimitMs,
      memoryLimitKB: input.memoryLimitKB,
      createdById,
      examples: {
        create: input.examples,
      },
      testCases: {
        create: input.testCases,
      },
      tags: {
        create: input.tags.map((name) => {
          const slug = name
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');

          return {
            tag: {
              connectOrCreate: {
                where: { slug },
                create: { name: name.trim(), slug },
              },
            },
          };
        }),
      },
    },
    include: adminProblemInclude,
  });
}

export async function updateProblemRecord(
  id: string,
  input: UpdateProblemInput,
  db: ProblemDbClient = prisma,
) {
  const { examples, testCases, tags, ...fields } = input;

  if (examples !== undefined) {
    await db.problemExample.deleteMany({ where: { problemId: id } });
  }

  if (testCases !== undefined) {
    await db.problemTestCase.deleteMany({ where: { problemId: id } });
  }

  if (tags !== undefined) {
    await db.problemTag.deleteMany({ where: { problemId: id } });
  }

  const tagConnections =
    tags?.map((name) => {
      const slug = name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

      return {
        tag: {
          connectOrCreate: {
            where: { slug },
            create: { name: name.trim(), slug },
          },
        },
      };
    }) ?? [];

  return db.problem.update({
    where: { id },
    data: {
      ...fields,
      ...(fields.status === 'PUBLISHED' ? { publishedAt: new Date() } : {}),
      ...(fields.status === 'DRAFT' ? { publishedAt: null } : {}),
      ...(examples !== undefined ? { examples: { create: examples } } : {}),
      ...(testCases !== undefined ? { testCases: { create: testCases } } : {}),
      ...(tags !== undefined ? { tags: { create: tagConnections } } : {}),
    },
    include: adminProblemInclude,
  });
}

export async function deleteProblemRecord(id: string, db: ProblemDbClient = prisma) {
  return db.problem.delete({
    where: { id },
  });
}

export async function withProblemTransaction<T>(
  callback: (tx: Parameters<Parameters<PrismaClient['$transaction']>[0]>[0]) => Promise<T>,
): Promise<T> {
  return prisma.$transaction((tx) => callback(tx));
}
