import { PageHeader } from '@/components';
import { getLearnTracks, getLessonSummaries } from '@/features/learn';
import { getProblemDifficultyCounts, getProblems } from '@/features/problems';

import { EMPTY_PROBLEM_PAGE, PROBLEM_LIST_PAGE_SIZE } from './ProblemListSection.constants';
import type { ProblemListSectionProps } from './ProblemListSection.interface';
import { ProblemListView } from './ProblemListSection.view';
import { parseProblemFilters } from './parse-problem-filters';

export async function ProblemListSection({ searchParams }: ProblemListSectionProps) {
  const filters = parseProblemFilters(searchParams);

  let problemPage = EMPTY_PROBLEM_PAGE;
  let difficultyCounts = { ALL: 0, EASY: 0, MEDIUM: 0, HARD: 0 };
  let hasError = false;

  const [tracks, lessons] = await Promise.all([getLearnTracks(), getLessonSummaries()]);

  try {
    [problemPage, difficultyCounts] = await Promise.all([
      getProblems({ ...filters, progress: undefined, limit: PROBLEM_LIST_PAGE_SIZE }),
      getProblemDifficultyCounts(),
    ]);
  } catch {
    hasError = true;
  }

  return (
    <>
      <PageHeader
        size="compact"
        eyebrow="DSA practice"
        title="Sharpen your problem-solving skills."
        description="Not sure where to begin? Just solve the one we picked for you."
      />
      <ProblemListView
        problemPage={problemPage}
        difficultyCounts={difficultyCounts}
        filters={filters}
        hasError={hasError}
        tracks={tracks}
        lessons={lessons}
      />
    </>
  );
}
