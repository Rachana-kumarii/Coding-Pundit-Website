'use client';

import { useMemo } from 'react';
import { z } from 'zod';

import type { LearnProgress } from '../interfaces/progress.interface';

import { readLocal, useLocalValue, writeLocal } from './local-store';

const PROGRESS_KEY = 'pundit:learn-progress';

const EMPTY_PROGRESS: LearnProgress = { lastLesson: null, completed: {} };

const progressSchema = z.object({
  lastLesson: z.string().nullable(),
  completed: z.record(z.string(), z.array(z.string())),
});

function parseProgress(value: string | null | undefined): LearnProgress {
  if (!value) return EMPTY_PROGRESS;

  try {
    return progressSchema.parse(JSON.parse(value));
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function completeTopic(lessonSlug: string, topicId: string) {
  const progress = parseProgress(readLocal(PROGRESS_KEY));
  const completed = progress.completed[lessonSlug] ?? [];

  if (completed.includes(topicId)) return;

  writeLocal(
    PROGRESS_KEY,
    JSON.stringify({
      lastLesson: lessonSlug,
      completed: { ...progress.completed, [lessonSlug]: [...completed, topicId] },
    }),
  );
}

export function useLearnProgress() {
  const value = useLocalValue(PROGRESS_KEY);

  return useMemo(() => ({ progress: parseProgress(value), isReady: value !== undefined }), [value]);
}
