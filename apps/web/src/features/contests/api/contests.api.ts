import { contests } from '../data/contests.data';
import type { Contest } from '../interfaces/contest.interface';

export function getUpcomingContests(now: number = Date.now()): Contest[] {
  return contests
    .filter((contest) => new Date(contest.endsAt).getTime() >= now)
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
}

export function getPastContests(now: number = Date.now()): Contest[] {
  return contests
    .filter((contest) => new Date(contest.endsAt).getTime() < now)
    .sort((a, b) => new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime());
}
