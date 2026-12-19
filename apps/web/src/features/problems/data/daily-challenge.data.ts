import type { Streak, TopSolver } from '@pundit/contracts';

export const mockDailyChallengeStreak: Streak = {
  currentStreak: 3,
  longestStreak: 7,
  weeks: [
    {
      weekStartDate: '2026-11-30T00:00:00Z',
      weekEndDate: '2026-12-06T23:59:59Z',
      challengesCompleted: 5,
      challengesAttempted: 7,
    },
    {
      weekStartDate: '2026-12-07T00:00:00Z',
      weekEndDate: '2026-12-13T23:59:59Z',
      challengesCompleted: 4,
      challengesAttempted: 6,
    },
  ],
  lastSolvedAt: '2026-12-12T10:00:00Z',
};

export const mockTopSolvers: TopSolver[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    rank: 1,
    fullName: 'Aanya Sharma',
    avatarUrl: 'https://example.com/avatars/aanya.png',
    rollNumber: 'CS25B001',
    score: 1420,
    challengesSolved: 12,
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    rank: 2,
    fullName: 'Rohan Mehta',
    avatarUrl: 'https://example.com/avatars/rohan.png',
    rollNumber: 'CS25B002',
    score: 1350,
    challengesSolved: 11,
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    rank: 3,
    fullName: 'Sneha Patel',
    avatarUrl: 'https://example.com/avatars/sneha.png',
    rollNumber: 'CS25B003',
    score: 1290,
    challengesSolved: 10,
  },
];

export const mockDailyChallengeStreakResponse = {
  data: mockDailyChallengeStreak,
};

export const mockTopSolversResponse = {
  data: mockTopSolvers,
};
