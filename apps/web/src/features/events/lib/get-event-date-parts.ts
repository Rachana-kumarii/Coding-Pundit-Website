import { EVENT_DATE_LOCALE, EVENT_TIME_ZONE } from '../constants/event.constants';
import type { EventDateParts } from '../interfaces/event-date-parts.interface';

export function getEventDateParts(isoDate: string): EventDateParts {
  const parts = new Intl.DateTimeFormat(EVENT_DATE_LOCALE, {
    day: '2-digit',
    month: 'short',
    timeZone: EVENT_TIME_ZONE,
  }).formatToParts(new Date(isoDate));

  return {
    day: parts.find((part) => part.type === 'day')?.value ?? '',
    month: parts.find((part) => part.type === 'month')?.value ?? '',
  };
}
