import { prisma } from '@pundit/db';
import type { SubmissionMode, SubmissionStatus } from '@pundit/db';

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
        orderBy: { order: 'asc' },
        select: {
          id: true,
          input: true,
          expectedOutput: true,
          isHidden: true,
          points: true,
          order: true,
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
    const completed = await tx.submission.update({
      where: { id },
      data: {
        ...data,
        results: {
          create: results,
        },
      },
      include: { results: true },
    });

    if (completed.mode === 'SUBMIT') {
      const now = new Date();

      const existingProgress = await tx.problemProgress.findUnique({
        where: {
          userId_problemId: {
            userId: completed.userId,
            problemId: completed.problemId,
          },
        },
      });

      const isAccepted = completed.status === 'ACCEPTED';

      await tx.problemProgress.upsert({
        where: {
          userId_problemId: {
            userId: completed.userId,
            problemId: completed.problemId,
          },
        },
        create: {
          userId: completed.userId,
          problemId: completed.problemId,
          status: isAccepted ? 'SOLVED' : 'ATTEMPTED',
          attemptsCount: 1,
          bestPoints: completed.pointsEarned,
          solvedAt: isAccepted ? now : null,
          lastAttemptAt: now,
        },
        update: {
          status: existingProgress?.status === 'SOLVED' || isAccepted ? 'SOLVED' : 'ATTEMPTED',
          attemptsCount: { increment: 1 },
          bestPoints: Math.max(existingProgress?.bestPoints ?? 0, completed.pointsEarned),
          solvedAt: existingProgress?.solvedAt ?? (isAccepted ? now : null),
          lastAttemptAt: now,
        },
      });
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
      orderBy: { createdAt: 'desc' },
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
    where: { userId },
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
