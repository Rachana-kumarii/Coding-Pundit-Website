import type { DailyChallenge, Streak, TopSolver } from '@pundit/contracts';

export const mockDailyChallenge: Omit<DailyChallenge, 'resetsAt'> = {
  number: 47,
  slug: 'pair-with-target-sum',
  title: 'Pair With Target Sum',
  difficulty: 'EASY',
  topics: ['Arrays', 'Hashing'],
  summary: 'Given an array of integers, find the two positions whose values add up to a target.',
  estimatedMinutes: 15,
  solvedCount: 5,
};

export const mockDailyChallengeStreak: Streak = {
  currentStreak: 5,
  longestStreak: 7,
  problemsSolved: 12,
  week: [
    { day: 'MON', isSolved: true },
    { day: 'TUE', isSolved: true },
    { day: 'WED', isSolved: true },
    { day: 'THU', isSolved: true },
    { day: 'FRI', isSolved: true },
    { day: 'SAT', isSolved: false },
    { day: 'SUN', isSolved: false },
  ],
  lastSolvedAt: '2026-12-18T10:00:00Z',
};

export const mockTopSolvers: TopSolver[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    rank: 1,
    fullName: 'Aanya Sharma',
    avatarUrl: null,
    rollNumber: 'CS25B001',
    timeTakenSeconds: 272,
    status: 'SOLVED',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    rank: 2,
    fullName: 'Rohan Mehta',
    avatarUrl: null,
    rollNumber: 'CS25B002',
    timeTakenSeconds: 318,
    status: 'SOLVED',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    rank: 3,
    fullName: 'Sneha Patel',
    avatarUrl: null,
    rollNumber: 'CS25B003',
    timeTakenSeconds: 401,
    status: 'SOLVED',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440004',
    rank: 4,
    fullName: 'Arjun Das',
    avatarUrl: null,
    rollNumber: 'CS25B004',
    timeTakenSeconds: 492,
    status: 'SOLVED',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440005',
    rank: 5,
    fullName: 'Meera Nair',
    avatarUrl: null,
    rollNumber: 'CS25B005',
    timeTakenSeconds: 567,
    status: 'SOLVED',
  },
];
