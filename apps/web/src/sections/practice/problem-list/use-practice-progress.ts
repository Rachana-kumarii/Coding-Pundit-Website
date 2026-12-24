'use client';

import { useEffect, useMemo, useState } from 'react';

import { getActiveSession } from '@/features/auth';
import { getNextProblem, getProblems, getUserProblemProgress } from '@/features/problems';
import type { Problem, ProblemListFilters, ProblemProgress } from '@/features/problems';

import { PROBLEM_LIST_PAGE_SIZE } from './ProblemListSection.constants';
import type { FilteredProblems, PracticeSession } from './ProblemListSection.interface';

export function usePracticeProgress(filters: ProblemListFilters) {
  const [session, setSession] = useState<PracticeSession>('loading');
  const [isReady, setIsReady] = useState(false);
  const [progress, setProgress] = useState<ProblemProgress[]>([]);
  const [allProblems, setAllProblems] = useState<Problem[]>([]);
  const [filtered, setFiltered] = useState<FilteredProblems | null>(null);

  useEffect(() => {
    let active = true;

    async function loadProgress() {
      const user = await getActiveSession().catch(() => undefined);

      if (!active) return;
      setSession(user ? 'member' : 'guest');

      const [problemPage, userProgress] = await Promise.all([
        getProblems().catch(() => null),
        user ? getUserProblemProgress().catch(() => null) : user === null ? [] : null,
      ]);

      if (!active) return;
      setAllProblems(userProgress ? (problemPage?.data ?? []) : []);
      setProgress(userProgress ?? []);
      setIsReady(true);
    }

    void loadProgress();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (session !== 'member' || !filters.progress) return;

    let active = true;

    getProblems({ ...filters, limit: PROBLEM_LIST_PAGE_SIZE })
      .catch(() => null)
      .then((problemPage) => {
        if (active) setFiltered({ filters, problemPage });
      });

    return () => {
      active = false;
    };
  }, [session, filters]);

  const progressByProblemId = useMemo(
    () => new Map(progress.map((item) => [item.problem.id, item])),
    [progress],
  );

  return {
    filtered: filtered?.filters === filters ? filtered : null,
    isReady,
    nextProblem: getNextProblem(allProblems, progressByProblemId),
    progressByProblemId,
    session,
  };
}
