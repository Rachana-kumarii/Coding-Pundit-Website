export type PracticeDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface PracticeProblem {
  id: number;
  title: string;
  difficulty: PracticeDifficulty;
  topic: string;
  description: string;
  example: string;
  hint: string;
  solution: string;
}
