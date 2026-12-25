import type { Contest } from '../../interfaces/contest.interface';

export interface NextContestCardProps {
  contest: Contest;
}

export interface ContestCountdownProps {
  startsAt: string;
  endsAt: string;
}
