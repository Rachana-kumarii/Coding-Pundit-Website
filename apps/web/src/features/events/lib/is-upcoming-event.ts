import type { Event } from '../interfaces/event.interface';

type EventTimes = Pick<Event, 'startsAt' | 'endsAt'>;

export function isUpcomingEvent(event: EventTimes, now: number = Date.now()): boolean {
  return new Date(event.endsAt ?? event.startsAt).getTime() >= now;
}

export function isPastEvent(event: EventTimes, now: number = Date.now()): boolean {
  return !isUpcomingEvent(event, now);
}

export function isRunningEvent(event: EventTimes, now: number = Date.now()): boolean {
  return new Date(event.startsAt).getTime() <= now && isUpcomingEvent(event, now);
}

export function byStartDateAscending(a: Event, b: Event): number {
  return a.startsAt.localeCompare(b.startsAt);
}

export function byStartDateDescending(a: Event, b: Event): number {
  return b.startsAt.localeCompare(a.startsAt);
}
