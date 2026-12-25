import type { Route } from 'next';

import type { Lesson, LessonSummary } from '../interfaces/lesson.interface';

export function toLessonSummary(lesson: Lesson): LessonSummary {
  return {
    slug: lesson.slug,
    trackId: lesson.trackId,
    title: lesson.title,
    description: lesson.description,
    href: `/learn/${lesson.trackId}/${lesson.slug}` as Route,
    topics: lesson.topics.map(({ id, title }) => ({ id, title })),
  };
}
