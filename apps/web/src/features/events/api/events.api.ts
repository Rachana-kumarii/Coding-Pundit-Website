import {
  eventAttendeeSchema,
  eventRegistrationResponseSchema,
  eventRegistrationStatusSchema,
  eventResponseSchema,
} from '@pundit/contracts';
import { z } from 'zod';

import { apiFetch, apiFetchPaginated } from '@/lib/api/api-client';
import { ApiRequestError } from '@/lib/api/api-request.error';

import { DEFAULT_UPCOMING_EVENTS_LIMIT } from '../constants/event.constants';
import type { Event } from '../interfaces/event.interface';
import type { EventDetail } from '../interfaces/event-detail.interface';
import {
  byStartDateAscending,
  byStartDateDescending,
  isPastEvent,
  isUpcomingEvent,
} from '../lib/is-upcoming-event';

const eventListSchema = z.array(eventResponseSchema);

async function fetchAllEvents(): Promise<Event[]> {
  return apiFetch('/events?page=1&limit=100', eventListSchema);
}

export async function getUpcomingEvents(
  limit: number = DEFAULT_UPCOMING_EVENTS_LIMIT,
): Promise<Event[]> {
  return (await fetchAllEvents())
    .filter((event) => isUpcomingEvent(event))
    .sort(byStartDateAscending)
    .slice(0, limit);
}

export async function getPastEvents(limit?: number): Promise<Event[]> {
  return (await fetchAllEvents())
    .filter((event) => isPastEvent(event))
    .sort(byStartDateDescending)
    .slice(0, limit);
}

export async function getAllEvents(): Promise<Event[]> {
  return (await fetchAllEvents()).sort(byStartDateDescending);
}

export async function getEventBySlug(slug: string): Promise<EventDetail | null> {
  try {
    return await apiFetch(`/events/${encodeURIComponent(slug)}`, eventResponseSchema);
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) {
      return null;
    }

    throw error;
  }
}

import type { CreateEventInput, UpdateEventInput } from '@pundit/contracts';

export type AdminEvent = z.infer<typeof eventResponseSchema>;

export interface AdminEventFilters {
  status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  search?: string;
  page?: number;
  limit?: number;
}

export async function getAdminEvents(filters: AdminEventFilters = {}) {
  const params = new URLSearchParams({
    page: String(filters.page ?? 1),
    limit: String(filters.limit ?? 100),
  });

  if (filters.status) params.set('status', filters.status);
  if (filters.search) params.set('search', filters.search);

  return apiFetchPaginated(`/events/admin?${params.toString()}`, eventResponseSchema);
}

export async function createEvent(input: CreateEventInput): Promise<AdminEvent> {
  return apiFetch('/events', eventResponseSchema, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function updateEvent(id: string, input: UpdateEventInput): Promise<AdminEvent> {
  return apiFetch(`/events/${encodeURIComponent(id)}`, eventResponseSchema, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

export async function deleteEvent(id: string): Promise<{ id: string }> {
  return apiFetch(`/events/${encodeURIComponent(id)}`, z.object({ id: z.uuid() }), {
    method: 'DELETE',
  });
}

export async function registerForEvent(eventId: string) {
  return apiFetch(
    `/events/${encodeURIComponent(eventId)}/register`,
    eventRegistrationResponseSchema,
    { method: 'POST' },
  );
}

export type EventRegistrationStatus = z.infer<typeof eventRegistrationStatusSchema>;

export async function getEventRegistrationStatus(eventId: string) {
  return apiFetch(
    `/events/${encodeURIComponent(eventId)}/registration`,
    eventRegistrationStatusSchema,
  );
}

export async function getEventAttendees(eventId: string, page = 1, limit = 20) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  return apiFetchPaginated(
    `/events/${encodeURIComponent(eventId)}/registrations?${params.toString()}`,
    eventAttendeeSchema,
  );
}
