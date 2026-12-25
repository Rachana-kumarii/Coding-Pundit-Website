import type { ProblemProgress } from '../api/problem-progress.api';
import { DIFFICULTIES } from '../constants/difficulty.constants';
import type { NextProblem, Problem } from '../interfaces/problem.interface';

export function getNextProblem(
  problems: Problem[],
  progressByProblemId: Map<string, ProblemProgress>,
): NextProblem | null {
  const started = problems.find(
    (problem) => progressByProblemId.get(problem.id)?.status === 'ATTEMPTED',
  );

  if (started) return { problem: started, isStarted: true };

  for (const difficulty of DIFFICULTIES) {
    const problem = problems.find(
      (item) => item.difficulty === difficulty && !progressByProblemId.has(item.id),
    );

    if (problem) return { problem, isStarted: false };
  }

  return null;
}
