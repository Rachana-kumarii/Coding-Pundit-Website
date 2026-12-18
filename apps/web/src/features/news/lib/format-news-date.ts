import { NEWS_DATE_LOCALE, NEWS_TIME_ZONE } from '../constants/news.constants';

export function formatNewsDate(isoDate: string): string {
  return new Intl.DateTimeFormat(NEWS_DATE_LOCALE, {
    day: 'numeric',
    month: 'short',
    timeZone: NEWS_TIME_ZONE,
  }).format(new Date(isoDate));
}

export function formatNewsDateLong(isoDate: string): string {
  return new Intl.DateTimeFormat(NEWS_DATE_LOCALE, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: NEWS_TIME_ZONE,
  }).format(new Date(isoDate));
}
