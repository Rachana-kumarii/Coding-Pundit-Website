import type {
  Lesson,
  LessonBlock,
  LessonSummary,
  PlayerAlgorithm,
  PracticeProblem,
  QuizQuestion,
} from '@/features/learn';

export interface LessonSectionProps {
  lesson: Lesson;
}

export interface LessonContentsProps {
  lesson: LessonSummary;
}

export interface LessonQuizProps {
  questions: QuizQuestion[];
}

export interface LessonPracticeProps {
  problems: PracticeProblem[];
}

export interface LearnCodeEditorProps {
  starterCode: string;
}

export interface TopicTrackerProps {
  lessonSlug: string;
  topicId: string;
}

export interface LessonBlockProps {
  block: LessonBlock;
}

export interface AlgorithmPlayerProps {
  algorithm: PlayerAlgorithm;
  values: number[];
  target?: number;
}

export interface PlayerFrame {
  values: number[];
  active: number[];
  done: number[];
  faded: number[];
  note: string;
}
