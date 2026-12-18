import type { Route } from 'next';

import type { LearnTrackId } from './track.interface';

export type CodeLanguage = 'Java' | 'C++' | 'Python';

export type PlayerAlgorithm =
  'linear-search' | 'binary-search' | 'bubble-sort' | 'selection-sort' | 'insertion-sort';

export interface LessonCodeSample {
  code: Record<CodeLanguage, string>;
  output: string;
}

export interface LessonDiagram {
  imageUrl: string;
  alt: string;
  caption?: string;
}

export type LessonBlock =
  | { type: 'text'; text: string }
  | { type: 'note'; text: string }
  | { type: 'steps'; items: string[] }
  | { type: 'cards'; items: { title: string; text: string }[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'array'; values: number[]; caption: string }
  | { type: 'levels'; rows: { label: string; groups: number[][] }[] }
  | { type: 'growth' }
  | { type: 'player'; algorithm: PlayerAlgorithm; values: number[]; target?: number }
  | ({ type: 'code'; isCollapsed?: boolean } & LessonCodeSample);

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface PracticeProblem {
  title: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  description: string;
  example: string;
  hint: string;
  solution: string;
}

export interface LessonTopic {
  id: string;
  title: string;
}

export interface LessonTopicContent extends LessonTopic {
  blocks: LessonBlock[];
  diagram?: LessonDiagram;
}

export interface LessonSummary {
  slug: string;
  trackId: LearnTrackId;
  title: string;
  description: string;
  href: Route;
  topics: LessonTopic[];
}

export interface Lesson extends Omit<LessonSummary, 'href'> {
  topics: LessonTopicContent[];
  starterCode: string;
  quiz: QuizQuestion[];
  practice: PracticeProblem[];
}
