import type { SubmissionStats } from '@pundit/contracts';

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

export interface PracticeStatsProps {
  session: 'loading' | 'guest' | 'member';
  isReady: boolean;
  stats: SubmissionStats | null;
}

export interface PracticeContinueLearningProps {
  tracks: LearnTrack[];
  lessons: LessonSummary[];
}
