'use client';

import { useEffect, useState } from 'react';

import { getDailyChallengeStreak, getSubmissionStats } from '@/features/problems';

import type { PracticeSession, PracticeStatsData } from './ProblemListSection.interface';

export function usePracticeStats(session: PracticeSession): PracticeStatsData | null {
  const [stats, setStats] = useState<PracticeStatsData | null>(null);

  useEffect(() => {
    if (session !== 'member') return;

    let active = true;

    async function loadStats() {
      const [submissions, streak] = await Promise.all([
        getSubmissionStats().catch(() => null),
        getDailyChallengeStreak().catch(() => null),
      ]);

      if (active) setStats({ submissions, streak });
    }

    void loadStats();

    return () => {
      active = false;
    };
  }, [session]);

  return stats;
}
