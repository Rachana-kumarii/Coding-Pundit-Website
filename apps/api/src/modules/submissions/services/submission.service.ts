import type { ExecutionRequest, ExecutionResult } from '@pundit/contracts/judge';
import type { ExecutionProvider } from '@/modules/judge/interfaces';

import { NotFoundError, ValidationError } from '@/lib/errors';
import {
  findProblemForSubmission,
  createSubmissionRecord,
  completeSubmissionRecord,
} from '../repositories/submission.repository';

type FinalStatus = Exclude<ExecutionResult['status'], 'queued' | 'processing'>;

const statusMap = {
  accepted: 'ACCEPTED',
  wrong_answer: 'WRONG_ANSWER',
  time_limit_exceeded: 'TIME_LIMIT_EXCEEDED',
  memory_limit_exceeded: 'MEMORY_LIMIT_EXCEEDED',
  compilation_error: 'COMPILATION_ERROR',
  runtime_error: 'RUNTIME_ERROR',
  internal_error: 'INTERNAL_ERROR',
} as const;

function normalizeOutput(value: string): string {
  return value.replace(/\r\n/g, '\n').trimEnd();
}

export async function createAndExecuteSubmission(
  input: ExecutionRequest,
  userId: string,
  provider: ExecutionProvider,
) {
  if (!input.problemId) {
    throw new NotFoundError('Problem');
  }

  const problem = await findProblemForSubmission(input.problemId);

  if (!problem) {
    throw new NotFoundError('Problem');
  }

  const testCases = problem.testCases.filter(
    (testCase) => input.mode === 'submit' || !testCase.isHidden,
  );

  if (testCases.length === 0) {
    throw new ValidationError([
      {
        field: 'problemId',
        message: 'This problem has no test cases available for execution',
      },
    ]);
  }

  const totalPoints = testCases.reduce((sum, testCase) => sum + testCase.points, 0);

  const submission = await createSubmissionRecord({
    userId,
    problemId: problem.id,
    language: input.language,
    mode: input.mode === 'test' ? 'TEST' : 'SUBMIT',
    sourceCode: input.sourceCode,
    totalTestCases: testCases.length,
    totalPoints,
  });

  const results = [];
  let passedTestCases = 0;
  let pointsEarned = 0;
  let executionTimeMs = 0;
  let memoryUsedKB = 0;
  let finalStatus: FinalStatus = 'accepted';

  for (const testCase of testCases) {
    let result: ExecutionResult;

    try {
      result = await provider.execute(
        {
          language: input.language,
          mode: 'run',
          sourceCode: input.sourceCode,
          stdin: testCase.input,
        },
        {
          timeLimitMs: problem.timeLimitMs,
          memoryLimitKB: problem.memoryLimitKB,
        },
      );
    } catch {
      result = {
        status: 'internal_error',
        stdout: null,
        stderr: 'Execution provider failed.',
        compileOutput: null,
        executionTimeMs: null,
        memoryUsedKB: null,
      };
    }

    let status: FinalStatus =
      result.status === 'queued' || result.status === 'processing'
        ? 'internal_error'
        : result.status;

    if (status === 'accepted') {
      status =
        result.stdout !== null &&
        normalizeOutput(result.stdout) === normalizeOutput(testCase.expectedOutput)
          ? 'accepted'
          : 'wrong_answer';
    }

    if (status === 'accepted') {
      passedTestCases += 1;
      pointsEarned += testCase.points;
    } else if (
      status === 'compilation_error' ||
      status === 'runtime_error' ||
      status === 'time_limit_exceeded' ||
      status === 'memory_limit_exceeded' ||
      status === 'internal_error'
    ) {
      finalStatus = status;
    } else if (finalStatus === 'accepted') {
      finalStatus = status;
    }

    executionTimeMs += result.executionTimeMs ?? 0;
    memoryUsedKB = Math.max(memoryUsedKB, result.memoryUsedKB ?? 0);

    results.push({
      testCaseId: testCase.id,
      testCaseOrder: testCase.order,
      isHidden: testCase.isHidden,
      points: testCase.points,
      status: statusMap[status],
      stdout: testCase.isHidden ? null : result.stdout,
      stderr: testCase.isHidden ? null : result.stderr,
      compileOutput: testCase.isHidden ? null : result.compileOutput,
      executionTimeMs: result.executionTimeMs === null ? null : Math.ceil(result.executionTimeMs),
      memoryUsedKB: result.memoryUsedKB === null ? null : Math.ceil(result.memoryUsedKB),
    });

    if (
      status === 'compilation_error' ||
      status === 'runtime_error' ||
      status === 'time_limit_exceeded' ||
      status === 'memory_limit_exceeded' ||
      status === 'internal_error'
    ) {
      break;
    }
  }

  const completed = await completeSubmissionRecord(
    submission.id,
    {
      status: statusMap[finalStatus],
      passedTestCases,
      pointsEarned,
      executionTimeMs: Math.ceil(executionTimeMs),
      memoryUsedKB: Math.ceil(memoryUsedKB),
    },
    results,
  );

  return {
    id: completed.id,
    mode: completed.mode,
    status: finalStatus,
    passedTestCases: completed.passedTestCases,
    totalTestCases: completed.totalTestCases,
    pointsEarned: completed.pointsEarned,
    totalPoints: completed.totalPoints,
    executionTimeMs: completed.executionTimeMs,
    memoryUsedKB: completed.memoryUsedKB,
    results: completed.results.map((item) => ({
      testCaseOrder: item.testCaseOrder,
      isHidden: item.isHidden,
      status: item.status.toLowerCase(),
      stdout: item.isHidden ? null : item.stdout,
      stderr: item.isHidden ? null : item.stderr,
      compileOutput: item.isHidden ? null : item.compileOutput,
      executionTimeMs: item.executionTimeMs,
      memoryUsedKB: item.memoryUsedKB,
    })),
  };
}
