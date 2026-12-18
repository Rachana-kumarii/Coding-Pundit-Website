import type { Lesson } from '../interfaces/lesson.interface';

import { INTRODUCTION_TO_DSA } from './lessons/introduction-to-dsa.data';
import { SEARCHING_AND_SORTING } from './lessons/searching-and-sorting.data';
import { TIME_AND_SPACE_COMPLEXITY } from './lessons/time-and-space-complexity.data';

export const lessons: Lesson[] = [
  INTRODUCTION_TO_DSA,
  TIME_AND_SPACE_COMPLEXITY,
  SEARCHING_AND_SORTING,
];
