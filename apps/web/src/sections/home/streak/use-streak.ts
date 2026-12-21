'use client';

import { useEffect, useState } from 'react';

import { getActiveSession, SESSION_CHANGED_EVENT } from '@/features/auth';
import { getDailyChallengeStreak } from '@/features/problems';

import type { StreakState } from './StreakSection.interface';

async function loadStreak(): Promise<StreakState> {
  const user = await getActiveSession();

  if (!user) return { status: 'guest', streak: null };

  return { status: 'member', streak: await getDailyChallengeStreak() };
}

export function useStreak(): StreakState {
  const [state, setState] = useState<StreakState>({ status: 'loading', streak: null });

  useEffect(() => {
    let isCurrent = true;

    const refresh = () =>
      loadStreak()
        .catch((): StreakState => ({ status: 'unavailable', streak: null }))
        .then((nextState) => {
          if (isCurrent) setState(nextState);
        });

    void refresh();
    window.addEventListener(SESSION_CHANGED_EVENT, refresh);

    return () => {
      isCurrent = false;
      window.removeEventListener(SESSION_CHANGED_EVENT, refresh);
    };
  }, []);

  return state;
}
