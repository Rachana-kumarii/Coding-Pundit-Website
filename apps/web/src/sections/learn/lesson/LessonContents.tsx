'use client';

import { CheckCircle2, Circle } from 'lucide-react';

import { cn } from '@pundit/ui';

import { useLearnProgress } from '@/features/learn';

import { LESSON_EXTRAS } from './LessonSection.constants';
import type { LessonContentsProps } from './LessonSection.interface';

export function LessonContents({ lesson }: LessonContentsProps) {
  const { progress } = useLearnProgress();
  const completed = progress.completed[lesson.slug] ?? [];
  const count = lesson.topics.filter((topic) => completed.includes(topic.id)).length;

  return (
    <aside className="border-border bg-card rounded-card h-fit border p-5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
      <div className="flex items-center justify-between text-sm">
        <p className="font-semibold">In this lesson</p>
        <p className="text-muted-foreground tabular-nums">
          {count}/{lesson.topics.length}
        </p>
      </div>
      <div className="bg-muted mt-3 h-1.5 overflow-hidden rounded-full">
        <div
          className="bg-primary h-full rounded-full transition-all duration-500"
          style={{ width: `${(count / lesson.topics.length) * 100}%` }}
        />
      </div>
      <nav aria-label="Lesson topics" className="mt-4 hidden lg:block">
        <ul className="space-y-1">
          {lesson.topics.map((topic) => {
            const isDone = completed.includes(topic.id);
            const Icon = isDone ? CheckCircle2 : Circle;

            return (
              <li key={topic.id}>
                <a
                  href={`#${topic.id}`}
                  className="text-muted-foreground hover:text-foreground flex items-center gap-2.5 py-1.5 text-sm"
                >
                  <Icon className={cn('size-4 shrink-0', isDone ? 'text-primary' : 'opacity-40')} />
                  {topic.title}
                </a>
              </li>
            );
          })}
        </ul>
        <ul className="border-border mt-3 space-y-1 border-t pt-3">
          {LESSON_EXTRAS.map((extra) => (
            <li key={extra.id}>
              <a
                href={`#${extra.id}`}
                className="text-muted-foreground hover:text-foreground block py-1.5 text-sm"
              >
                {extra.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
