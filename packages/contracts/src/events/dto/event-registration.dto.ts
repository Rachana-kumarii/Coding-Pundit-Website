import type { z } from 'zod';

import type {
  eventAttendeeListResponseSchema,
  eventAttendeeSchema,
  eventRegistrationResponseSchema,
  eventRegistrationStatusSchema,
} from '../schemas';

export type EventRegistrationResponse = z.infer<typeof eventRegistrationResponseSchema>;

export type EventRegistrationStatus = z.infer<typeof eventRegistrationStatusSchema>;

export type EventAttendee = z.infer<typeof eventAttendeeSchema>;

export type EventAttendeeListResponse = z.infer<typeof eventAttendeeListResponseSchema>;
