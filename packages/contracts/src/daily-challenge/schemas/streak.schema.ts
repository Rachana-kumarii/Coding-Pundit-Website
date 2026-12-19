import { z } from 'zod';

export const streakWeekSchema = z.object({
  weekStartDate: z.string().datetime(),
  weekEndDate: z.string().datetime(),
  challengesCompleted: z.number().int().nonnegative(),
  challengesAttempted: z.number().int().nonnegative(),
});

export const streakSchema = z.object({
  currentStreak: z.number().int().nonnegative(),
  longestStreak: z.number().int().nonnegative(),
  weeks: z.array(streakWeekSchema),
  lastSolvedAt: z.string().datetime().nullable(),
});

export const streakResponseSchema = z.object({
  data: streakSchema,
});
