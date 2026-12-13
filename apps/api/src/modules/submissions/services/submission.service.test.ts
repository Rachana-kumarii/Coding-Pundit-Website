import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { ExecutionRequest, ExecutionResult } from '@pundit/contracts/judge';
import type { ExecutionProvider } from '@/modules/judge/interfaces';

import {
  completeSubmissionRecord,
  createSubmissionRecord,
  findProblemForSubmission,
} from '../repositories/submission.repository';
import { createAndExecuteSubmission } from './submission.service';

vi.mock('../repositories/submission.repository', () => ({
  findProblemForSubmission: vi.fn(),
  createSubmissionRecord: vi.fn(),
  completeSubmissionRecord: vi.fn(),
}));

const problem = {
  id: 'problem-123',
  timeLimitMs: 2000,
  memoryLimitKB: 128000,
  testCases: [
    {
      id: 'case-1',
      input: '1',
      expectedOutput: '1',
      isHidden: false,
      points: 10,
      order: 1,
    },
    {
      id: 'case-2',
      input: '2',
      expectedOutput: '2',
      isHidden: true,
      points: 20,
      order: 2,
    },
  ],
};

const acceptedResult: ExecutionResult = {
  status: 'accepted',
  stdout: '1\n',
  stderr: null,
  compileOutput: null,
  executionTimeMs: 10.2,
  memoryUsedKB: 1024.5,
};

function createInput(mode: 'test' | 'submit' = 'test'): ExecutionRequest {
  return {
    language: 'java',
    mode,
    sourceCode: 'class Main {}',
    stdin: '',
    problemId: 'problem-123',
  };
}

function createProvider(execute: ExecutionProvider['execute']): ExecutionProvider {
  return { execute };
}

function setupRepository() {
  vi.mocked(findProblemForSubmission).mockResolvedValue(
    problem as Awaited<ReturnType<typeof findProblemForSubmission>>,
  );

  vi.mocked(createSubmissionRecord).mockResolvedValue({
    id: 'submission-123',
  } as Awaited<ReturnType<typeof createSubmissionRecord>>);

  vi.mocked(completeSubmissionRecord).mockImplementation(
    async (id, data, results) =>
      ({
        id,
        ...data,
        mode: 'TEST',
        totalTestCases: results.length,
        totalPoints: results.reduce((sum, result) => sum + result.points, 0),
        results: results.map((result) => ({
          ...result,
          status: result.status,
        })),
      }) as Awaited<ReturnType<typeof completeSubmissionRecord>>,
  );
}

describe('createAndExecuteSubmission', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    setupRepository();
  });

  it('accepts a submission when all visible test cases pass', async () => {
    const provider = createProvider(vi.fn().mockResolvedValue(acceptedResult));

    const result = await createAndExecuteSubmission(createInput('test'), 'user-123', provider);

    expect(result.status).toBe('accepted');
    expect(result.passedTestCases).toBe(1);
    expect(provider.execute).toHaveBeenCalledTimes(1);
  });

  it('returns wrong_answer when output does not match', async () => {
    const provider = createProvider(
      vi.fn().mockResolvedValue({
        ...acceptedResult,
        stdout: 'wrong',
      }),
    );

    const result = await createAndExecuteSubmission(createInput(), 'user-123', provider);

    expect(result.status).toBe('wrong_answer');
    expect(result.passedTestCases).toBe(0);
  });

  it('does not execute hidden cases in TEST mode', async () => {
    const provider = createProvider(vi.fn().mockResolvedValue(acceptedResult));

    await createAndExecuteSubmission(createInput('test'), 'user-123', provider);

    expect(provider.execute).toHaveBeenCalledTimes(1);
  });

  it('executes hidden cases in SUBMIT mode without exposing their output', async () => {
    const provider = createProvider(vi.fn().mockResolvedValue(acceptedResult));

    const result = await createAndExecuteSubmission(createInput('submit'), 'user-123', provider);

    expect(provider.execute).toHaveBeenCalledTimes(2);
    expect(result.results[1]).toMatchObject({
      isHidden: true,
      stdout: null,
      stderr: null,
      compileOutput: null,
    });
  });

  it('finalizes the submission as internal_error when the provider throws', async () => {
    const provider = createProvider(vi.fn().mockRejectedValue(new Error('Provider unavailable')));

    const result = await createAndExecuteSubmission(createInput(), 'user-123', provider);

    expect(result.status).toBe('internal_error');
    expect(completeSubmissionRecord).toHaveBeenCalledWith(
      'submission-123',
      expect.objectContaining({ status: 'INTERNAL_ERROR' }),
      expect.any(Array),
    );
  });

  it('prioritizes time_limit_exceeded over an earlier wrong_answer', async () => {
    const provider = createProvider(
      vi
        .fn()
        .mockResolvedValueOnce({ ...acceptedResult, stdout: 'wrong' })
        .mockResolvedValueOnce({ ...acceptedResult, status: 'time_limit_exceeded' }),
    );

    const result = await createAndExecuteSubmission(createInput('submit'), 'user-123', provider);

    expect(result.status).toBe('time_limit_exceeded');
    expect(provider.execute).toHaveBeenCalledTimes(2);
  });

  it('prioritizes runtime_error over an earlier wrong_answer', async () => {
    const provider = createProvider(
      vi
        .fn()
        .mockResolvedValueOnce({ ...acceptedResult, stdout: 'wrong' })
        .mockResolvedValueOnce({ ...acceptedResult, status: 'runtime_error' }),
    );

    const result = await createAndExecuteSubmission(createInput('submit'), 'user-123', provider);

    expect(result.status).toBe('runtime_error');
    expect(provider.execute).toHaveBeenCalledTimes(2);
  });

  it('normalizes line endings and trailing whitespace when comparing output', async () => {
    const provider = createProvider(
      vi.fn().mockResolvedValue({
        ...acceptedResult,
        stdout: '1\r\n  ',
      }),
    );

    const result = await createAndExecuteSubmission(createInput(), 'user-123', provider);

    expect(result.status).toBe('accepted');
  });
});
