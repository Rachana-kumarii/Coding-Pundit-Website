import { DIFFICULTIES } from '@/features/problems';
import type { ProblemListFilters } from '@/features/problems';

import type { ProblemListSectionProps } from './ProblemListSection.interface';

export function parseProblemFilters(
  searchParams: ProblemListSectionProps['searchParams'],
): ProblemListFilters {
  const read = (key: string) => [searchParams[key]].flat()[0]?.trim() || undefined;

  const page = Number(read('page'));
  const progress = read('progress');

  return {
    page: Number.isInteger(page) && page > 0 ? page : 1,
    search: read('search')?.slice(0, 100),
    difficulty: DIFFICULTIES.find((item) => item === read('difficulty')),
    tag: read('tag')?.slice(0, 40),
    progress: progress === 'SOLVED' || progress === 'UNSOLVED' ? progress : undefined,
  };
}
