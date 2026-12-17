import type { FastifyInstance } from 'fastify';

import {
  createEventSchema,
  paginationQuerySchema,
  eventListQuerySchema,
  eventParamsSchema,
  eventSlugParamsSchema,
  updateEventSchema,
  PERMISSIONS,
} from '@pundit/contracts';

import { getAuthenticatedUser, requirePermission } from '@/lib/auth/authorization';
import { ok, paginated } from '@/lib/http';

import {
  createEvent,
  deleteEvent,
  getPublishedEvent,
  listAdminEvents,
  listPublishedEvents,
  updateEvent,
  registerForEvent,
  getEventRegistrationStatus,
  listEventAttendees,
} from '../services/event.service';

export async function eventController(app: FastifyInstance): Promise<void> {
  app.get('/events', async (request) => {
    const query = eventListQuerySchema.parse(request.query);
    const result = await listPublishedEvents(query);

    return paginated(result.data, result.pagination);
  });

  app.get('/events/admin', async (request) => {
    await requirePermission(request, PERMISSIONS.CONTENT_READ);
    const query = eventListQuerySchema.parse(request.query);
    const result = await listAdminEvents(query);

    return paginated(result.data, result.pagination);
  });

  app.get('/events/:id/registration', async (request) => {
    const user = await getAuthenticatedUser(request);
    const { id } = eventParamsSchema.parse(request.params);

    return ok(await getEventRegistrationStatus(id, user.id));
  });

  app.post('/events/:id/register', async (request) => {
    const user = await getAuthenticatedUser(request);
    const { id } = eventParamsSchema.parse(request.params);

    return ok(await registerForEvent(id, user));
  });

  app.get('/events/:id/registrations', async (request) => {
    await requirePermission(request, PERMISSIONS.CONTENT_READ);
    const { id } = eventParamsSchema.parse(request.params);
    const query = paginationQuerySchema.parse(request.query);
    const result = await listEventAttendees(id, query);

    return paginated(result.data, result.pagination);
  });

  app.get('/events/:slug', async (request) => {
    const { slug } = eventSlugParamsSchema.parse(request.params);

    return ok(await getPublishedEvent(slug));
  });

  app.post('/events', async (request) => {
    const actor = await requirePermission(request, PERMISSIONS.CONTENT_WRITE);
    const input = createEventSchema.parse(request.body);

    return ok(await createEvent(input, actor.id));
  });

  app.patch('/events/:id', async (request) => {
    const { id } = eventParamsSchema.parse(request.params);
    const input = updateEventSchema.parse(request.body);

    const permission =
      input.status === 'PUBLISHED' ? PERMISSIONS.CONTENT_PUBLISH : PERMISSIONS.CONTENT_WRITE;

    const actor = await requirePermission(request, permission);

    return ok(await updateEvent(id, input, actor.id));
  });

  app.delete('/events/:id', async (request) => {
    const actor = await requirePermission(request, PERMISSIONS.CONTENT_DELETE);
    const { id } = eventParamsSchema.parse(request.params);

    return ok(await deleteEvent(id, actor.id));
  });
}
