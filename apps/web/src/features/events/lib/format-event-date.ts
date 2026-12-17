import { EVENT_DATE_LOCALE, EVENT_TIME_ZONE } from '../constants/event.constants';

export function formatEventDate(isoDate: string): string {
  return new Intl.DateTimeFormat(EVENT_DATE_LOCALE, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: EVENT_TIME_ZONE,
  }).format(new Date(isoDate));
}
