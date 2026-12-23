import {
  EVENT_END_BEFORE_START_MESSAGE,
  type CreateEventInput,
  type EventListQuery,
  type UpdateEventInput,
} from '@pundit/contracts';

import {
  ConflictError,
  DATABASE_ERROR_CODES,
  ForbiddenError,
  hasErrorCode,
  NotFoundError,
  ValidationError,
} from '@/lib/errors';
import { createAuditLog } from '@/modules/audit/services/audit.service';
import {
  assertCanChangeContent,
  assertCanEditItem,
  type ContentActor,
} from '@/modules/problems/services/content-permission.service';

import { EVENT_OVER_MESSAGE, EVENT_SLUG_TAKEN_MESSAGE } from '../constants';
import {
  findEvents,
  findEventBySlug,
  findEventById,
  lockEvent,
  createEventRecord,
  updateEventRecord,
  deleteEventRecord,
  withEventTransaction,
  upsertEventRegistration,
  findEventRegistration,
  findEventAttendees,
} from '../repositories/event.repository';

interface EventDates {
  startsAt: Date;
  endsAt: Date | null;
}

function throwSlugTaken(error: unknown): never {
  if (hasErrorCode(error, DATABASE_ERROR_CODES.UNIQUE_VIOLATION)) {
    throw new ConflictError(EVENT_SLUG_TAKEN_MESSAGE);
  }

  throw error;
}

function throwEventMissing(error: unknown): never {
  if (hasErrorCode(error, DATABASE_ERROR_CODES.FOREIGN_KEY_VIOLATION)) {
    throw new NotFoundError('Published event');
  }

  throw error;
}

function assertValidDates(input: UpdateEventInput, existing: EventDates): void {
  if (input.startsAt === undefined && input.endsAt === undefined) return;

  const startsAt = input.startsAt === undefined ? existing.startsAt : new Date(input.startsAt);
  const endsAt = input.endsAt === undefined ? existing.endsAt : input.endsAt;

  if (endsAt && new Date(endsAt) < startsAt) {
    throw new ValidationError([{ field: 'endsAt', message: EVENT_END_BEFORE_START_MESSAGE }]);
  }
}

function isEventOver({ startsAt, endsAt }: EventDates): boolean {
  return (endsAt ?? startsAt).getTime() < Date.now();
}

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
    const event = await createEventRecord(input, createdById, tx).catch(throwSlugTaken);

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

export async function updateEvent(id: string, input: UpdateEventInput, actor: ContentActor) {
  assertCanChangeContent(actor, input);

  return withEventTransaction(async (tx) => {
    const existing = await lockEvent(id, tx);

    if (!existing) {
      throw new NotFoundError('Event');
    }

    assertCanEditItem(actor, input, existing.status);
    assertValidDates(input, existing);

    const event = await updateEventRecord(id, input, existing.publishedAt, tx).catch(
      throwSlugTaken,
    );

    await createAuditLog(
      {
        actorId: actor.id,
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
    const existing = await lockEvent(id, tx);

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

  if (isEventOver(event) && !(await findEventRegistration(eventId, user.id))) {
    throw new ConflictError(EVENT_OVER_MESSAGE);
  }

  return upsertEventRegistration(eventId, user.id).catch(throwEventMissing);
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
