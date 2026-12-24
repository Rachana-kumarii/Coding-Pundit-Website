import type { LucideIcon } from 'lucide-react';

import type { Streak, SubmissionStats } from '@pundit/contracts';

import type { LearnTrack, LessonSummary } from '@/features/learn';
import type {
  Problem,
  ProblemDifficultyCounts,
  ProblemListFilters,
  ProblemPage,
} from '@/features/problems';

export interface ProblemListSectionProps {
  searchParams: Record<string, string | string[] | undefined>;
}

export interface ProblemListViewProps {
  problemPage: ProblemPage;
  difficultyCounts: ProblemDifficultyCounts;
  filters: ProblemListFilters;
  hasError: boolean;
  tracks: LearnTrack[];
  lessons: LessonSummary[];
}

export interface FilteredProblems {
  filters: ProblemListFilters;
  problemPage: ProblemPage | null;
}

export interface NextProblemCardProps {
  problem: Problem;
  isStarted: boolean;
}

export type PracticeSession = 'loading' | 'guest' | 'member';

export interface PracticeStatsProps {
  session: PracticeSession;
}

export interface PracticeStatsData {
  submissions: SubmissionStats | null;
  streak: Streak | null;
}

export interface PracticeStatItem {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
}

export interface PracticeContinueLearningProps {
  tracks: LearnTrack[];
  lessons: LessonSummary[];
}
