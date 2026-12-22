import { EVENT_DATE_LOCALE } from '@/features/events';

import type { CalendarMonth } from './CalendarSection.interface';

const DAYS_IN_WEEK = 7;
const MONTHS_IN_YEAR = 12;

function toUtcDate(year: number, monthIndex: number, day: number) {
  return new Date(Date.UTC(year, monthIndex, day));
}

function toDateKey(year: number, monthIndex: number, day: number) {
  return toUtcDate(year, monthIndex, day).toISOString().slice(0, 10);
}

export function getMonthOfKey(dateKey: string, offset = 0): CalendarMonth {
  const [year = 1970, month = 1] = dateKey.split('-').map(Number);
  const total = year * MONTHS_IN_YEAR + month - 1 + offset;

  return { year: Math.floor(total / MONTHS_IN_YEAR), monthIndex: total % MONTHS_IN_YEAR };
}

export function buildMonthGrid({ year, monthIndex }: CalendarMonth): (string | null)[] {
  const leadingBlanks = toUtcDate(year, monthIndex, 1).getUTCDay();
  const daysInMonth = toUtcDate(year, monthIndex + 1, 0).getUTCDate();
  const days = Array.from({ length: daysInMonth }, (_, index) =>
    toDateKey(year, monthIndex, index + 1),
  );
  const cells = [...Array<null>(leadingBlanks).fill(null), ...days];
  const trailingBlanks = (DAYS_IN_WEEK - (cells.length % DAYS_IN_WEEK)) % DAYS_IN_WEEK;

  return [...cells, ...Array<null>(trailingBlanks).fill(null)];
}

export function formatMonthLabel({ year, monthIndex }: CalendarMonth): string {
  return new Intl.DateTimeFormat(EVENT_DATE_LOCALE, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(toUtcDate(year, monthIndex, 1));
}

export function formatDayLabel(dateKey: string): string {
  return new Intl.DateTimeFormat(EVENT_DATE_LOCALE, {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${dateKey}T00:00:00Z`));
}

export function getDayNumber(dateKey: string): number {
  return Number(dateKey.slice(8));
}
