import type { z } from 'zod';

import type { createEventSchema, eventListQuerySchema, updateEventSchema } from '../schemas';

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
export type EventListQuery = z.infer<typeof eventListQuerySchema>;
