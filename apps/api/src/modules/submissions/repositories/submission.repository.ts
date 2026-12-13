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
    return tx.submission.update({
      where: { id },
      data: {
        ...data,
        results: {
          create: results,
        },
      },
      include: { results: true },
    });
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
