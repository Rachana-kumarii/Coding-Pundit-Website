import { paginationQuerySchema } from '../../common/schemas/pagination.schema';
import { z } from 'zod';

import {
  EVENT_CATEGORIES,
  EVENT_STATUSES,
  MAX_EVENT_DESCRIPTION_LENGTH,
  MAX_EVENT_SLUG_LENGTH,
  MAX_EVENT_SUMMARY_LENGTH,
  MAX_EVENT_TITLE_LENGTH,
} from '../constants';

export const eventCategorySchema = z.enum(EVENT_CATEGORIES);
export const eventStatusSchema = z.enum(EVENT_STATUSES);

const eventFields = {
  title: z.string().trim().min(3).max(MAX_EVENT_TITLE_LENGTH),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(MAX_EVENT_SLUG_LENGTH)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  summary: z.string().trim().min(1).max(MAX_EVENT_SUMMARY_LENGTH),
  description: z.string().trim().min(1).max(MAX_EVENT_DESCRIPTION_LENGTH),
  category: eventCategorySchema,
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime().nullable().optional(),
  location: z.string().trim().min(2).max(200),
  coverImageUrl: z.string().url().nullable().optional(),
  registrationUrl: z.string().url().nullable().optional(),
};

export const createEventSchema = z
  .object(eventFields)
  .refine((data) => !data.endsAt || new Date(data.endsAt) >= new Date(data.startsAt), {
    message: 'Event end date must be after its start date',
    path: ['endsAt'],
  });

export const updateEventSchema = z
  .object({
    title: eventFields.title.optional(),
    slug: eventFields.slug.optional(),
    summary: eventFields.summary.optional(),
    description: eventFields.description.optional(),
    category: eventFields.category.optional(),
    startsAt: eventFields.startsAt.optional(),
    endsAt: eventFields.endsAt,
    location: eventFields.location.optional(),
    coverImageUrl: eventFields.coverImageUrl,
    registrationUrl: eventFields.registrationUrl,
    status: eventStatusSchema.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

export const eventListQuerySchema = paginationQuerySchema.extend({
  search: z.string().trim().min(1).max(100).optional(),
  category: eventCategorySchema.optional(),
  status: eventStatusSchema.optional(),
});

export const eventParamsSchema = z.object({ id: z.uuid() });
export const eventSlugParamsSchema = z.object({
  slug: z.string().min(1).max(MAX_EVENT_SLUG_LENGTH),
});
