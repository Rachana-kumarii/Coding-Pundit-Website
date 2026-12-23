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
}

export interface FilteredProblems {
  filters: ProblemListFilters;
  problemPage: ProblemPage | null;
}

export interface NextProblemCardProps {
  problem: Problem;
  isStarted: boolean;
}
