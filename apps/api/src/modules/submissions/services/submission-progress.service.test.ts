import { beforeEach, describe, expect, it, vi } from 'vitest';

import { findUserProblemProgress } from '../repositories/submission.repository';
import { getUserProblemProgress } from './submission-progress.service';

vi.mock('../repositories/submission.repository', () => ({
  findUserProblemProgress: vi.fn(),
}));

describe('submission progress service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns progress belonging to the requested user', async () => {
    const progress = [
      {
        status: 'SOLVED',
        attemptsCount: 2,
        bestPoints: 100,
        solvedAt: new Date(),
        lastAttemptAt: new Date(),
        problem: {
          id: 'problem-1',
          title: 'Two Sum',
          slug: 'two-sum',
          difficulty: 'EASY',
        },
      },
    ];

    vi.mocked(findUserProblemProgress).mockResolvedValue(
      progress as Awaited<ReturnType<typeof findUserProblemProgress>>,
    );

    const result = await getUserProblemProgress('user-123');

    expect(findUserProblemProgress).toHaveBeenCalledWith('user-123');
    expect(result).toEqual(progress);
  });

  it('returns an empty array when the user has no progress', async () => {
    vi.mocked(findUserProblemProgress).mockResolvedValue([]);

    const result = await getUserProblemProgress('user-123');

    expect(result).toEqual([]);
  });
});
