import type { Route } from 'next';

import type { LessonSummary } from '../interfaces/lesson.interface';
import type { LearnProgress, NextLessonStep } from '../interfaces/progress.interface';

export function isLessonComplete(lesson: LessonSummary, progress: LearnProgress): boolean {
  const completed = progress.completed[lesson.slug] ?? [];

  return lesson.topics.every((topic) => completed.includes(topic.id));
}

export function getNextStep(
  lessons: LessonSummary[],
  progress: LearnProgress,
): NextLessonStep | null {
  const unfinished = lessons.filter((lesson) => !isLessonComplete(lesson, progress));
  const lesson = unfinished.find((item) => item.slug === progress.lastLesson) ?? unfinished[0];

  if (!lesson) return null;

  const completed = progress.completed[lesson.slug] ?? [];
  const topic = lesson.topics.find((item) => !completed.includes(item.id));

  if (!topic) return null;

  const isStarted = completed.length > 0;

  return {
    title: lesson.title,
    topic: topic.title,
    href: isStarted ? (`${lesson.href}#${topic.id}` as Route) : lesson.href,
    isStarted,
  };
}
