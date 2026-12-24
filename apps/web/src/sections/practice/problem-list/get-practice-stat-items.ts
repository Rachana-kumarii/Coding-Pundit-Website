import { Award, CheckCircle2, Flame } from 'lucide-react';

import {
  PRACTICE_RANK_TEXT,
  PRACTICE_SOLVED_TEXT,
  PRACTICE_STATS_EMPTY_VALUE,
  PRACTICE_STATS_UNAVAILABLE,
  PRACTICE_STREAK_TEXT,
} from './ProblemListSection.constants';
import type { PracticeStatItem, PracticeStatsData } from './ProblemListSection.interface';

function getSolvedDetail(submissions: PracticeStatsData['submissions']): string {
  if (!submissions) return PRACTICE_STATS_UNAVAILABLE;
  if (submissions.totalSubmissions === 0) return PRACTICE_SOLVED_TEXT.noSubmissions;

  return PRACTICE_SOLVED_TEXT.acceptanceRate(submissions.acceptanceRate);
}

export function getPracticeStatItems(stats: PracticeStatsData | null): PracticeStatItem[] {
  const { submissions, streak } = stats ?? { submissions: null, streak: null };

  return [
    {
      label: PRACTICE_SOLVED_TEXT.label,
      value: submissions ? String(submissions.solvedProblems) : PRACTICE_STATS_EMPTY_VALUE,
      detail: stats ? getSolvedDetail(submissions) : PRACTICE_SOLVED_TEXT.guest,
      icon: CheckCircle2,
    },
    {
      label: PRACTICE_STREAK_TEXT.label,
      value: streak ? String(streak.currentStreak) : PRACTICE_STATS_EMPTY_VALUE,
      detail: streak
        ? PRACTICE_STREAK_TEXT.longest(streak.longestStreak)
        : stats
          ? PRACTICE_STATS_UNAVAILABLE
          : PRACTICE_STREAK_TEXT.guest,
      icon: Flame,
    },
    {
      label: PRACTICE_RANK_TEXT.label,
      value: PRACTICE_STATS_EMPTY_VALUE,
      detail: stats ? PRACTICE_RANK_TEXT.comingSoon : PRACTICE_RANK_TEXT.guest,
      icon: Award,
    },
  ];
}
