import { PageHeader } from '@/components';
import { getProblems } from '@/features/problems';
import type { Problem } from '@/features/problems';

import { ProblemListView } from './ProblemListSection.view';

export async function ProblemListSection() {
  let problems: Problem[] = [];
  let hasError = false;

  try {
    problems = await getProblems({ page: 1, limit: 100 });
  } catch {
    hasError = true;
  }

  return (
    <>
      <PageHeader
        eyebrow="DSA practice"
        title="Sharpen your problem-solving skills."
        description="Practice data structures and algorithms, track your progress and prepare for technical interviews."
      />
      <ProblemListView problems={problems} hasError={hasError} />
    </>
  );
}
