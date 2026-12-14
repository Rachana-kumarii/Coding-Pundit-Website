import { z } from 'zod';

import { eventCategorySchema, eventStatusSchema } from './event.schema';

export const eventResponseSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  slug: z.string(),
  summary: z.string(),
  description: z.string(),
  category: eventCategorySchema,
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime().nullable(),
  location: z.string(),
  coverImageUrl: z.string().nullable(),
  registrationUrl: z.string().nullable(),
  status: eventStatusSchema,
  createdById: z.uuid(),
  publishedAt: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const publicEventListResponseSchema = z.object({
  data: z.array(eventResponseSchema),
  meta: z.object({
    pagination: z.object({
      page: z.number().int().positive(),
      limit: z.number().int().positive(),
      total: z.number().int().nonnegative(),
      totalPages: z.number().int().nonnegative(),
    }),
  }),
});
