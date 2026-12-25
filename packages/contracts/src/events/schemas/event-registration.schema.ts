import { paginatedResponseSchema } from '../../common/schemas/response.schema';
import { z } from 'zod';

export const eventRegistrationResponseSchema = z.object({
  id: z.uuid(),
  eventId: z.uuid(),
  userId: z.uuid(),
  registeredAt: z.string().datetime(),
});

export const eventRegistrationStatusSchema = z.object({
  isRegistered: z.boolean(),
  registeredAt: z.string().datetime().nullable(),
});

export const eventAttendeeSchema = z.object({
  id: z.uuid(),
  fullName: z.string(),
  email: z.string().email(),
  rollNumber: z.string().nullable(),
  branch: z.string().nullable(),
  year: z.number().int().nullable(),
  registeredAt: z.string().datetime(),
});

export const eventAttendeeListResponseSchema = paginatedResponseSchema(eventAttendeeSchema);
