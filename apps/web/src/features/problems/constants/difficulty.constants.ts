import type { Problem } from '../interfaces/problem.interface';

export const DIFFICULTIES = ['EASY', 'MEDIUM', 'HARD'] as const;

export const DIFFICULTY_LABELS: Record<Problem['difficulty'], string> = {
  EASY: 'Easy',
  MEDIUM: 'Medium',
  HARD: 'Hard',
};

export const DIFFICULTY_CLASSES: Record<Problem['difficulty'], string> = {
  EASY: 'bg-emerald-500/10 text-emerald-700',
  MEDIUM: 'bg-amber-500/15 text-amber-800',
  HARD: 'bg-rose-500/10 text-rose-700',
};
