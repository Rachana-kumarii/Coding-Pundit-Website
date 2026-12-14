import type { CreateEventInput, EventListQuery, UpdateEventInput } from '@pundit/contracts';

import { ForbiddenError, NotFoundError } from '@/lib/errors';
import { createAuditLog } from '@/modules/audit/services/audit.service';

import {
  findEvents,
  findEventBySlug,
  findEventById,
  createEventRecord,
  updateEventRecord,
  deleteEventRecord,
  withEventTransaction,
  upsertEventRegistration,
  findEventRegistration,
  findEventAttendees,
} from '../repositories/event.repository';

export async function listPublishedEvents(input: EventListQuery) {
  const { events, total } = await findEvents(input, true);

  return {
    data: events,
    pagination: {
      page: input.page,
      limit: input.limit,
      total,
      totalPages: Math.ceil(total / input.limit),
    },
  };
}

export async function listAdminEvents(input: EventListQuery) {
  const { events, total } = await findEvents(input);

  return {
    data: events,
    pagination: {
      page: input.page,
      limit: input.limit,
      total,
      totalPages: Math.ceil(total / input.limit),
    },
  };
}

export async function getPublishedEvent(slug: string) {
  const event = await findEventBySlug(slug);

  if (!event) {
    throw new NotFoundError('Event');
  }

  return event;
}

export async function createEvent(input: CreateEventInput, createdById: string) {
  return withEventTransaction(async (tx) => {
    const event = await createEventRecord(input, createdById, tx);

    await createAuditLog(
      {
        actorId: createdById,
        action: 'EVENT_CREATED',
        targetType: 'EVENT',
        targetId: event.id,
      },
      tx,
    );

    return event;
  });
}

export async function updateEvent(id: string, input: UpdateEventInput, actorId: string) {
  return withEventTransaction(async (tx) => {
    const existing = await findEventById(id, tx);

    if (!existing) {
      throw new NotFoundError('Event');
    }

    const event = await updateEventRecord(id, input, tx);

    await createAuditLog(
      {
        actorId,
        action: 'EVENT_UPDATED',
        targetType: 'EVENT',
        targetId: event.id,
      },
      tx,
    );

    return event;
  });
}

export async function deleteEvent(id: string, actorId: string) {
  return withEventTransaction(async (tx) => {
    const existing = await findEventById(id, tx);

    if (!existing) {
      throw new NotFoundError('Event');
    }

    await deleteEventRecord(id, tx);

    await createAuditLog(
      {
        actorId,
        action: 'EVENT_DELETED',
        targetType: 'EVENT',
        targetId: id,
      },
      tx,
    );

    return { id };
  });
}

export async function registerForEvent(
  eventId: string,
  user: { id: string; rollNumber: string | null; branch: string | null; year: string | null },
) {
  if (!user.rollNumber || !user.branch || !user.year) {
    throw new ForbiddenError('A complete student profile is required to register');
  }

  const event = await findEventById(eventId);

  if (!event || event.status !== 'PUBLISHED') {
    throw new NotFoundError('Published event');
  }

  return upsertEventRegistration(eventId, user.id);
}

export async function getEventRegistrationStatus(eventId: string, userId: string) {
  const event = await findEventById(eventId);

  if (!event || event.status !== 'PUBLISHED') {
    throw new NotFoundError('Published event');
  }

  const registration = await findEventRegistration(eventId, userId);

  return {
    isRegistered: Boolean(registration),
    registeredAt: registration?.registeredAt ?? null,
  };
}

export async function listEventAttendees(eventId: string, input: { page: number; limit: number }) {
  const event = await findEventById(eventId);

  if (!event) {
    throw new NotFoundError('Event');
  }

  const { data, total } = await findEventAttendees(eventId, input);

  return {
    data,
    pagination: {
      page: input.page,
      limit: input.limit,
      total,
      totalPages: Math.ceil(total / input.limit),
    },
  };
}
