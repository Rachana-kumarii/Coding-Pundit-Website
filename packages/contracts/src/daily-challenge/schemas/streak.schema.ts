import { z } from 'zod';

import { STREAK_WEEKDAYS } from '../constants';

export const streakDaySchema = z.object({
  day: z.enum(STREAK_WEEKDAYS),
  isSolved: z.boolean(),
});

export const streakSchema = z.object({
  currentStreak: z.number().int().nonnegative(),
  longestStreak: z.number().int().nonnegative(),
  problemsSolved: z.number().int().nonnegative(),
  week: z.array(streakDaySchema).length(STREAK_WEEKDAYS.length),
  lastSolvedAt: z.string().datetime().nullable(),
});

export const streakResponseSchema = z.object({ data: streakSchema });
