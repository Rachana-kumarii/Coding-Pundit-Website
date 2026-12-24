import { prisma } from '@pundit/db';
import type { PrismaClient } from '@pundit/db';

import type {
  CreateProblemInput,
  ProblemAdminListQuery,
  ProblemListQuery,
  UpdateProblemInput,
} from '@pundit/contracts';
import { containsText } from '@/lib/search';

type ProblemTransaction = Parameters<Parameters<PrismaClient['$transaction']>[0]>[0];
type ProblemDbClient = PrismaClient | ProblemTransaction;

const displayOrder: { [field in 'order' | 'createdAt' | 'id']?: 'asc' }[] = [
  { order: 'asc' },
  { createdAt: 'asc' },
  { id: 'asc' },
];

const publicProblemInclude = {
  examples: {
    orderBy: displayOrder,
  },
  tags: {
    include: { tag: true },
  },
} as const;

const adminProblemInclude = {
  ...publicProblemInclude,
  testCases: {
    orderBy: displayOrder,
  },
} as const;

function toTagSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

async function findOrCreateTags(names: string[], db: ProblemDbClient) {
  const nameBySlug = new Map<string, string>();

  for (const name of names) {
    const slug = toTagSlug(name);

    if (!nameBySlug.has(slug)) nameBySlug.set(slug, name.trim());
  }

  const slugs = [...nameBySlug.keys()].sort();

  await db.tag.createMany({
    data: slugs.map((slug) => ({ slug, name: nameBySlug.get(slug) ?? slug })),
    skipDuplicates: true,
  });

  return db.tag.findMany({ where: { slug: { in: slugs } }, select: { id: true } });
}

function withSequentialOrder<T extends { order: number }>(items: T[]): T[] {
  return [...items]
    .sort((first, second) => first.order - second.order)
    .map((item, index) => ({ ...item, order: index }));
}

export async function findPublishedProblems(input: ProblemListQuery, userId?: string) {
  const where = {
    status: 'PUBLISHED' as const,
    ...(input.difficulty ? { difficulty: input.difficulty } : {}),
    ...(input.tag ? { tags: { some: { tag: { slug: input.tag } } } } : {}),
    ...(userId && input.progress === 'SOLVED'
      ? { userProgress: { some: { userId, status: 'SOLVED' as const } } }
      : {}),
    ...(userId && input.progress === 'UNSOLVED'
      ? { userProgress: { none: { userId, status: 'SOLVED' as const } } }
      : {}),
    ...(input.search
      ? {
          OR: [
            { title: containsText(input.search) },
            { description: containsText(input.search) },
            {
              tags: {
                some: {
                  tag: { name: containsText(input.search) },
                },
              },
            },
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
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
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
          OR: [{ title: containsText(input.search) }, { description: containsText(input.search) }],
        }
      : {}),
  };

  const [problems, total] = await prisma.$transaction([
    prisma.problem.findMany({
      where,
      include: adminProblemInclude,
      skip: (input.page - 1) * input.limit,
      take: input.limit,
      orderBy: [{ updatedAt: 'desc' }, { id: 'asc' }],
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

export async function lockProblem(id: string, tx: ProblemTransaction) {
  await tx.$queryRaw`SELECT "id" FROM "problems" WHERE "id" = ${id}::uuid FOR UPDATE`;

  return findProblemById(id, tx);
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
  const tags = await findOrCreateTags(input.tags, db);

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
        create: withSequentialOrder(input.examples),
      },
      testCases: {
        create: withSequentialOrder(input.testCases),
      },
      tags: {
        create: tags.map(({ id }) => ({ tagId: id })),
      },
    },
    include: adminProblemInclude,
  });
}

export async function updateProblemRecord(
  id: string,
  input: UpdateProblemInput,
  publishedAt: Date | null,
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

  const tagRecords = tags === undefined ? [] : await findOrCreateTags(tags, db);

  return db.problem.update({
    where: { id },
    data: {
      ...fields,
      ...(fields.status === 'PUBLISHED' ? { publishedAt: publishedAt ?? new Date() } : {}),
      ...(fields.status === 'DRAFT' ? { publishedAt: null } : {}),
      ...(examples !== undefined ? { examples: { create: withSequentialOrder(examples) } } : {}),
      ...(testCases !== undefined ? { testCases: { create: withSequentialOrder(testCases) } } : {}),
      ...(tags !== undefined
        ? { tags: { create: tagRecords.map((tag) => ({ tagId: tag.id })) } }
        : {}),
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
  callback: (tx: ProblemTransaction) => Promise<T>,
  options?: { timeout?: number },
): Promise<T> {
  return prisma.$transaction((tx) => callback(tx), options);
}

export async function findPublishedProblemTopics() {
  return prisma.tag.findMany({
    where: { problems: { some: { problem: { status: 'PUBLISHED' } } } },
    select: {
      name: true,
      slug: true,
      _count: {
        select: {
          problems: { where: { problem: { status: 'PUBLISHED' } } },
        },
      },
    },
    orderBy: { name: 'asc' },
  });
}

export async function findPublishedProblemDifficultyCounts() {
  const grouped = await prisma.problem.groupBy({
    by: ['difficulty'],
    where: { status: 'PUBLISHED' },
    _count: { _all: true },
  });

  return {
    ALL: grouped.reduce((total, item) => total + item._count._all, 0),
    EASY: grouped.find((item) => item.difficulty === 'EASY')?._count._all ?? 0,
    MEDIUM: grouped.find((item) => item.difficulty === 'MEDIUM')?._count._all ?? 0,
    HARD: grouped.find((item) => item.difficulty === 'HARD')?._count._all ?? 0,
  };
}
