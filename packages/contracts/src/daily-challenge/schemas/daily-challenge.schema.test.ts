import { describe, expect, it } from 'vitest';

import { streakSchema } from './streak.schema';
import { topSolverSchema, topSolversResponseSchema } from './top-solvers.schema';

describe('streakSchema', () => {
  const valid = {
    currentStreak: 3,
    longestStreak: 5,
    weeks: [
      {
        weekStartDate: '2026-12-07T00:00:00Z',
        weekEndDate: '2026-12-13T23:59:59Z',
        challengesCompleted: 5,
        challengesAttempted: 7,
      },
    ],
    lastSolvedAt: '2026-12-12T10:00:00Z',
  };

  it('accepts a valid streak', () => {
    const result = streakSchema.safeParse(valid);

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.currentStreak).toBe(3);
      expect(result.data.longestStreak).toBe(5);
    }
  });

  it('rejects a negative current streak', () => {
    expect(streakSchema.safeParse({ ...valid, currentStreak: -1 }).success).toBe(false);
  });

  it('accepts null lastSolvedAt', () => {
    const result = streakSchema.safeParse({ ...valid, lastSolvedAt: null });

    expect(result.success).toBe(true);
  });
});

describe('topSolverSchema', () => {
  const valid = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    rank: 1,
    fullName: 'Student One',
    avatarUrl: 'https://example.com/avatar.png',
    rollNumber: 'ME25B001',
    score: 1420,
    challengesSolved: 12,
  };

  it('accepts a valid top solver', () => {
    const result = topSolverSchema.safeParse(valid);

    expect(result.success).toBe(true);
  });

  it('rejects a non-positive rank', () => {
    expect(topSolverSchema.safeParse({ ...valid, rank: 0 }).success).toBe(false);
  });

  it('accepts a null avatar URL', () => {
    const result = topSolverSchema.safeParse({ ...valid, avatarUrl: null });

    expect(result.success).toBe(true);
  });
});

describe('topSolversResponseSchema', () => {
  it('wraps an array of top solvers', () => {
    const result = topSolversResponseSchema.safeParse({
      data: [
        {
          id: '550e8400-e29b-41d4-a716-446655440000',
          rank: 1,
          fullName: 'Student One',
          avatarUrl: null,
          rollNumber: null,
          score: 1420,
          challengesSolved: 12,
        },
      ],
    });

    expect(result.success).toBe(true);
  });
});
