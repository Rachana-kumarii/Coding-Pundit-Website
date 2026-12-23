import { prisma } from '@pundit/db';
import type { PrismaClient, SubmissionMode, SubmissionStatus } from '@pundit/db';

type SubmissionTransaction = Parameters<Parameters<PrismaClient['$transaction']>[0]>[0];

const UNJUDGED_STATUSES = ['QUEUED', 'PROCESSING', 'INTERNAL_ERROR'] as const;

export async function findProblemForSubmission(problemId: string) {
  return prisma.problem.findFirst({
    where: {
      id: problemId,
      status: 'PUBLISHED',
    },
    select: {
      id: true,
      timeLimitMs: true,
      memoryLimitKB: true,
      testCases: {
        orderBy: [{ order: 'asc' }, { createdAt: 'asc' }, { id: 'asc' }],
        select: {
          id: true,
          input: true,
          expectedOutput: true,
          isHidden: true,
          points: true,
        },
      },
    },
  });
}

export async function createSubmissionRecord(data: {
  userId: string;
  problemId: string;
  language: string;
  mode: 'TEST' | 'SUBMIT';
  sourceCode: string;
  totalTestCases: number;
  totalPoints: number;
}) {
  return prisma.submission.create({
    data: {
      ...data,
      status: 'PROCESSING',
    },
  });
}

export async function failSubmissionRecord(id: string): Promise<void> {
  await prisma.submission.updateMany({
    where: { id, status: 'PROCESSING' },
    data: { status: 'INTERNAL_ERROR' },
  });
}

async function findRemainingTestCaseIds(
  submissionId: string,
  testCaseIds: string[],
  tx: SubmissionTransaction,
): Promise<Set<string>> {
  await tx.$queryRaw`
    SELECT "problems"."id" FROM "problems"
    JOIN "submissions" ON "submissions"."problemId" = "problems"."id"
    WHERE "submissions"."id" = ${submissionId}::uuid
    FOR KEY SHARE OF "problems"`;

  const testCases = await tx.problemTestCase.findMany({
    where: { id: { in: testCaseIds } },
    select: { id: true },
  });

  return new Set(testCases.map((testCase) => testCase.id));
}

async function recordAttempt(
  submission: { userId: string; problemId: string; status: SubmissionStatus; pointsEarned: number },
  tx: SubmissionTransaction,
) {
  const { userId, problemId, pointsEarned } = submission;
  const now = new Date();

  await tx.problemProgress.createMany({ data: [{ userId, problemId }], skipDuplicates: true });

  const progress = await tx.problemProgress.update({
    where: { userId_problemId: { userId, problemId } },
    data: { attemptsCount: { increment: 1 }, lastAttemptAt: now },
  });

  await tx.problemProgress.update({
    where: { id: progress.id },
    data: {
      bestPoints: Math.max(progress.bestPoints, pointsEarned),
      ...(submission.status === 'ACCEPTED'
        ? { status: 'SOLVED', solvedAt: progress.solvedAt ?? now }
        : {}),
    },
  });
}

export async function completeSubmissionRecord(
  id: string,
  data: {
    status:
      | 'ACCEPTED'
      | 'WRONG_ANSWER'
      | 'TIME_LIMIT_EXCEEDED'
      | 'MEMORY_LIMIT_EXCEEDED'
      | 'COMPILATION_ERROR'
      | 'RUNTIME_ERROR'
      | 'INTERNAL_ERROR';
    passedTestCases: number;
    pointsEarned: number;
    executionTimeMs: number | null;
    memoryUsedKB: number | null;
  },
  results: {
    testCaseId: string;
    testCaseOrder: number;
    isHidden: boolean;
    points: number;
    status:
      | 'ACCEPTED'
      | 'WRONG_ANSWER'
      | 'TIME_LIMIT_EXCEEDED'
      | 'MEMORY_LIMIT_EXCEEDED'
      | 'COMPILATION_ERROR'
      | 'RUNTIME_ERROR'
      | 'INTERNAL_ERROR';
    stdout: string | null;
    stderr: string | null;
    compileOutput: string | null;
    executionTimeMs: number | null;
    memoryUsedKB: number | null;
  }[],
) {
  return prisma.$transaction(async (tx) => {
    const remainingTestCaseIds = await findRemainingTestCaseIds(
      id,
      results.map((result) => result.testCaseId),
      tx,
    );

    const completed = await tx.submission.update({
      where: { id },
      data: {
        ...data,
        results: {
          create: results.map((result) => ({
            ...result,
            testCaseId: remainingTestCaseIds.has(result.testCaseId) ? result.testCaseId : null,
          })),
        },
      },
      include: { results: { orderBy: { testCaseOrder: 'asc' } } },
    });

    if (completed.mode === 'SUBMIT' && completed.status !== 'INTERNAL_ERROR') {
      await recordAttempt(completed, tx);
    }

    return completed;
  });
}

export async function findUserSubmissions(
  userId: string,
  input: {
    page: number;
    limit: number;
    problemId?: string;
    status?: SubmissionStatus;
    mode?: SubmissionMode;
  },
) {
  const where = {
    userId,
    ...(input.problemId ? { problemId: input.problemId } : {}),
    ...(input.status ? { status: input.status } : {}),
    ...(input.mode ? { mode: input.mode } : {}),
  };

  const [submissions, total] = await prisma.$transaction([
    prisma.submission.findMany({
      where,
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      skip: (input.page - 1) * input.limit,
      take: input.limit,
      select: {
        id: true,
        problemId: true,
        language: true,
        mode: true,
        status: true,
        passedTestCases: true,
        totalTestCases: true,
        pointsEarned: true,
        totalPoints: true,
        executionTimeMs: true,
        memoryUsedKB: true,
        createdAt: true,
        problem: {
          select: {
            title: true,
            slug: true,
            difficulty: true,
          },
        },
      },
    }),
    prisma.submission.count({ where }),
  ]);

  return { submissions, total };
}

export async function findUserSubmissionById(id: string, userId: string) {
  return prisma.submission.findFirst({
    where: { id, userId },
    select: {
      id: true,
      problemId: true,
      language: true,
      mode: true,
      sourceCode: true,
      status: true,
      passedTestCases: true,
      totalTestCases: true,
      pointsEarned: true,
      totalPoints: true,
      executionTimeMs: true,
      memoryUsedKB: true,
      createdAt: true,
      problem: {
        select: {
          title: true,
          slug: true,
          difficulty: true,
        },
      },
      results: {
        orderBy: { testCaseOrder: 'asc' },
        select: {
          testCaseOrder: true,
          isHidden: true,
          points: true,
          status: true,
          stdout: true,
          stderr: true,
          compileOutput: true,
          executionTimeMs: true,
          memoryUsedKB: true,
        },
      },
    },
  });
}

export async function findUserSubmissionStats(userId: string) {
  const where = {
    userId,
    mode: 'SUBMIT' as const,
    status: { notIn: [...UNJUDGED_STATUSES] },
  };

  const [totalSubmissions, acceptedSubmissions, solvedProblems, languageStats] = await Promise.all([
    prisma.submission.count({ where }),
    prisma.submission.count({
      where: {
        ...where,
        status: 'ACCEPTED',
      },
    }),
    prisma.submission.findMany({
      where: {
        ...where,
        status: 'ACCEPTED',
      },
      distinct: ['problemId'],
      select: {
        problemId: true,
      },
    }),
    prisma.submission.groupBy({
      by: ['language'],
      where,
      _count: {
        _all: true,
      },
      orderBy: {
        language: 'asc',
      },
    }),
  ]);

  return {
    totalSubmissions,
    acceptedSubmissions,
    solvedProblems: solvedProblems.length,
    languageStats: languageStats.map((item) => ({
      language: item.language,
      submissions: item._count._all,
    })),
  };
}

export async function findUserProblemProgress(userId: string) {
  return prisma.problemProgress.findMany({
    where: { userId, problem: { status: 'PUBLISHED' } },
    orderBy: { lastAttemptAt: 'desc' },
    select: {
      status: true,
      attemptsCount: true,
      bestPoints: true,
      solvedAt: true,
      lastAttemptAt: true,
      problem: {
        select: {
          id: true,
          title: true,
          slug: true,
          difficulty: true,
        },
      },
    },
  });
}
