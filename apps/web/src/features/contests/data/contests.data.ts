import type { Contest } from '../interfaces/contest.interface';

export const contests: Contest[] = [
  {
    id: '1',
    slug: 'weekly-coding-challenge',
    title: 'Weekly Coding Challenge',
    platform: 'Coding Pundit',
    description: 'Practice problem-solving with a set of coding challenges.',
    startsAt: '2027-01-10T10:00:00+05:30',
    endsAt: '2027-01-10T12:00:00+05:30',
    duration: '2 hours',
    difficulty: 'Beginner',
    registrationUrl: null,
  },
  {
    id: '2',
    slug: 'algorithm-arena',
    title: 'Algorithm Arena',
    platform: 'Coding Pundit',
    description: 'Test your algorithmic thinking and problem-solving skills.',
    startsAt: '2027-01-17T10:00:00+05:30',
    endsAt: '2027-01-17T13:00:00+05:30',
    duration: '3 hours',
    difficulty: 'Intermediate',
    registrationUrl: null,
  },
  {
    id: '3',
    slug: 'beginner-coding-contest',
    title: 'Beginner Coding Contest',
    platform: 'Coding Pundit',
    description:
      'A coding contest to practice programming fundamentals and problem-solving skills.',
    startsAt: '2026-12-05T10:00:00+05:30',
    endsAt: '2026-12-05T12:00:00+05:30',
    duration: '2 hours',
    difficulty: 'Beginner',
    registrationUrl: null,
  },
];
