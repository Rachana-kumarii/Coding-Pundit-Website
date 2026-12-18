'use client';

import { CheckCircle2 } from 'lucide-react';

import { isLessonComplete } from '../../lib/get-next-step';
import { useLearnProgress } from '../../lib/learn-progress';

import type { LessonStatusProps } from './LessonStatus.interface';

export function LessonStatus({ lesson }: LessonStatusProps) {
  const { progress } = useLearnProgress();
  const count = progress.completed[lesson.slug]?.length ?? 0;

  if (isLessonComplete(lesson, progress)) {
    return (
      <span className="text-primary inline-flex items-center gap-1.5 text-xs font-medium">
        <CheckCircle2 className="size-4" />
        Done
      </span>
    );
  }

  return (
    <span className="text-muted-foreground text-xs tabular-nums">
      {count > 0 ? `${count} of ${lesson.topics.length} topics` : `${lesson.topics.length} topics`}
    </span>
  );
}
