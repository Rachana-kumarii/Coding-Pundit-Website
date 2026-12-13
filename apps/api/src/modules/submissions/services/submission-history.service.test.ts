import { beforeEach, describe, expect, it, vi } from 'vitest';

import { NotFoundError } from '@/lib/errors';

import { findUserSubmissionById, findUserSubmissions } from '../repositories/submission.repository';
import { getUserSubmission, listUserSubmissions } from './submission-history.service';

vi.mock('../repositories/submission.repository', () => ({
  findUserSubmissionById: vi.fn(),
  findUserSubmissions: vi.fn(),
}));

describe('submission history service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns paginated submissions for the authenticated user', async () => {
    vi.mocked(findUserSubmissions).mockResolvedValue({
      submissions: [{ id: 'submission-1' }],
      total: 21,
    } as Awaited<ReturnType<typeof findUserSubmissions>>);

    const result = await listUserSubmissions('user-1', {
      page: 2,
      limit: 10,
    });

    expect(findUserSubmissions).toHaveBeenCalledWith('user-1', {
      page: 2,
      limit: 10,
    });
    expect(result.pagination).toEqual({
      page: 2,
      limit: 10,
      total: 21,
      totalPages: 3,
    });
    expect(result.data).toHaveLength(1);
  });

  it('redacts hidden test case output in submission details', async () => {
    vi.mocked(findUserSubmissionById).mockResolvedValue({
      id: 'submission-1',
      results: [
        {
          testCaseOrder: 1,
          isHidden: false,
          stdout: 'visible output',
          stderr: null,
          compileOutput: null,
        },
        {
          testCaseOrder: 2,
          isHidden: true,
          stdout: 'secret output',
          stderr: 'secret error',
          compileOutput: 'secret compile output',
        },
      ],
    } as Awaited<ReturnType<typeof findUserSubmissionById>>);

    const result = await getUserSubmission('submission-1', 'user-1');

    expect(findUserSubmissionById).toHaveBeenCalledWith('submission-1', 'user-1');
    expect(result.results.at(0)?.stdout).toBe('visible output');
    expect(result.results[1]).toMatchObject({
      isHidden: true,
      stdout: null,
      stderr: null,
      compileOutput: null,
    });
  });

  it('throws NotFoundError when the submission is not owned by the user', async () => {
    vi.mocked(findUserSubmissionById).mockResolvedValue(null);

    await expect(getUserSubmission('submission-1', 'user-2')).rejects.toBeInstanceOf(NotFoundError);

    expect(findUserSubmissionById).toHaveBeenCalledWith('submission-1', 'user-2');
  });
});
