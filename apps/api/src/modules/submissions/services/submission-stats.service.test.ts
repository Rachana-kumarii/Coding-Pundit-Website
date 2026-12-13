import { beforeEach, describe, expect, it, vi } from 'vitest';

import { findUserSubmissionStats } from '../repositories/submission.repository';

import { getUserSubmissionStats } from './submission-stats.service';

vi.mock('../repositories/submission.repository', () => ({
  findUserSubmissionStats: vi.fn(),
}));

describe('submission stats service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns submission statistics with acceptance rate', async () => {
    vi.mocked(findUserSubmissionStats).mockResolvedValue({
      totalSubmissions: 10,
      acceptedSubmissions: 4,
      solvedProblems: 3,
      languageStats: [
        { language: 'C++', submissions: 6 },
        { language: 'Java', submissions: 4 },
      ],
    });

    const result = await getUserSubmissionStats('user-1');

    expect(findUserSubmissionStats).toHaveBeenCalledWith('user-1');
    expect(result).toEqual({
      totalSubmissions: 10,
      acceptedSubmissions: 4,
      solvedProblems: 3,
      languageStats: [
        { language: 'C++', submissions: 6 },
        { language: 'Java', submissions: 4 },
      ],
      acceptanceRate: 40,
    });
  });

  it('returns zero acceptance rate when there are no submissions', async () => {
    vi.mocked(findUserSubmissionStats).mockResolvedValue({
      totalSubmissions: 0,
      acceptedSubmissions: 0,
      solvedProblems: 0,
      languageStats: [],
    });

    const result = await getUserSubmissionStats('user-1');

    expect(result.acceptanceRate).toBe(0);
  });
});
