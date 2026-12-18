import type { LucideIcon } from 'lucide-react';
import type { Route } from 'next';

import type { LessonSummary } from '@/features/learn';

export interface LearnTileProps {
  title: string;
  description: string;
  href: Route;
  label: string;
  icon: LucideIcon;
}

export interface ContinueLearningProps {
  lessons: LessonSummary[];
}
