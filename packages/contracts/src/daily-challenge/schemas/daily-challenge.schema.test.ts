import { describe, expect, it } from 'vitest';

import { dailyChallengeSchema } from './daily-challenge.schema';
import { streakSchema } from './streak.schema';
import { topSolverSchema, topSolversResponseSchema } from './top-solvers.schema';

describe('dailyChallengeSchema', () => {
  const valid = {
    number: 47,
    slug: 'pair-with-target-sum',
    title: 'Pair With Target Sum',
    difficulty: 'EASY',
    topics: ['Arrays'],
    summary: 'Find two numbers that add up to a target.',
    estimatedMinutes: 15,
    solvedCount: 0,
    resetsAt: '2026-12-19T18:30:00Z',
  };

  it('accepts a valid daily challenge', () => {
    expect(dailyChallengeSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects a challenge without a slug', () => {
    expect(dailyChallengeSchema.safeParse({ ...valid, slug: undefined }).success).toBe(false);
  });
});

describe('streakSchema', () => {
  const valid = {
    currentStreak: 3,
    longestStreak: 5,
    problemsSolved: 12,
    week: [
      { day: 'MON', isSolved: true },
      { day: 'TUE', isSolved: true },
      { day: 'WED', isSolved: true },
      { day: 'THU', isSolved: false },
      { day: 'FRI', isSolved: false },
      { day: 'SAT', isSolved: false },
      { day: 'SUN', isSolved: false },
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

  it('rejects a week with missing days', () => {
    expect(streakSchema.safeParse({ ...valid, week: valid.week.slice(1) }).success).toBe(false);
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
    timeTakenSeconds: 272,
    status: 'SOLVED',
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
          timeTakenSeconds: 272,
          status: 'SOLVED',
        },
      ],
    });

    expect(result.success).toBe(true);
  });
});
