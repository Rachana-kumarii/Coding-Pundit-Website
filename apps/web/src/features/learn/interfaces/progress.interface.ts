import type { Route } from 'next';

export interface LearnProgress {
  lastLesson: string | null;
  completed: Record<string, string[]>;
}

export interface NextLessonStep {
  title: string;
  topic: string;
  href: Route;
  isStarted: boolean;
}
