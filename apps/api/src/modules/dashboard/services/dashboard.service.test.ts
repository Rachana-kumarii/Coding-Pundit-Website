import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getUserSubmissionStats } from '@/modules/submissions/services/submission-stats.service';
import { listUserSubmissions } from '@/modules/submissions/services/submission-history.service';

import { getUserDashboard } from './dashboard.service';

vi.mock('@/modules/submissions/services/submission-stats.service', () => ({
  getUserSubmissionStats: vi.fn(),
}));

vi.mock('@/modules/submissions/services/submission-history.service', () => ({
  listUserSubmissions: vi.fn(),
}));

describe('dashboard service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns user statistics and recent submissions', async () => {
    const stats = {
      totalSubmissions: 10,
      acceptedSubmissions: 4,
      solvedProblems: 3,
      languageStats: [{ language: 'C++', submissions: 10 }],
      acceptanceRate: 40,
    };

    const submissions = [
      {
        id: 'submission-1',
        problemId: 'problem-1',
        language: 'C++',
        status: 'ACCEPTED',
      },
    ] as Awaited<ReturnType<typeof listUserSubmissions>>['data'];

    vi.mocked(getUserSubmissionStats).mockResolvedValue(stats);
    vi.mocked(listUserSubmissions).mockResolvedValue({
      data: submissions,
      pagination: {
        page: 1,
        limit: 5,
        total: 1,
        totalPages: 1,
      },
    });

    const result = await getUserDashboard('user-1');

    expect(getUserSubmissionStats).toHaveBeenCalledWith('user-1');
    expect(listUserSubmissions).toHaveBeenCalledWith('user-1', {
      page: 1,
      limit: 5,
    });
    expect(result).toEqual({
      stats,
      recentSubmissions: submissions,
    });
  });
});
