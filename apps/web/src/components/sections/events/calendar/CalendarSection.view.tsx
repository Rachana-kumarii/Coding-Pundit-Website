'use client';

import { useMemo, useState } from 'react';
import { buttonVariants, cn } from '@pundit/ui';
import { CALENDAR_TEXT, EVENT_TIME_ZONE } from './constants';

export interface CalendarEventItem {
  id?: string;
  title: string;
  startsAt: string | Date;
}

export interface CalendarSectionViewProps {
  events: CalendarEventItem[];
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

function formatDateKeyInTimeZone(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);

  const year = parts.find((part) => part.type === 'year')?.value ?? '1970';
  const month = parts.find((part) => part.type === 'month')?.value ?? '01';
  const day = parts.find((part) => part.type === 'day')?.value ?? '01';
  return `${year}-${month}-${day}`;
}

export function CalendarSectionView({ events }: CalendarSectionViewProps) {
  const todayKey = useMemo(
    () => formatDateKeyInTimeZone(new Date(), EVENT_TIME_ZONE),
    [],
  );

  const [initialYear, initialMonth] = useMemo<[number, number]>(() => {
  const parts = todayKey.split('-').map(Number);
  const y = parts[0];
  const m = parts[1];
  return [
    y !== undefined && Number.isFinite(y) ? y : 1970,
    m !== undefined && Number.isFinite(m) ? (m || 1) - 1 : 0,
  ];
}, [todayKey]);

  const [year, setYear] = useState<number>(initialYear);
  const [monthIndex, setMonthIndex] = useState<number>(initialMonth);

  const days = useMemo(() => {
    const eventsByDate = new Map<string, CalendarEventItem[]>();
    for (const event of events) {
      const parsed = new Date(event.startsAt);
      if (Number.isNaN(parsed.getTime())) continue;
      const key = formatDateKeyInTimeZone(parsed, EVENT_TIME_ZONE);
      const list = eventsByDate.get(key) ?? [];
      list.push(event);
      eventsByDate.set(key, list);
    }

    const firstOfMonth = new Date(Date.UTC(year, monthIndex, 1));
    const startWeekday = firstOfMonth.getUTCDay();
    const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
    const prevMonthDays = new Date(Date.UTC(year, monthIndex, 0)).getUTCDate();

    const cells: Array<{
      dateKey: string;
      dayNumber: number;
      isCurrentMonth: boolean;
      events: CalendarEventItem[];
    }> = [];

    for (let i = startWeekday - 1; i >= 0; i--) {
      const dayNumber = prevMonthDays - i;
      const date = new Date(Date.UTC(year, monthIndex - 1, dayNumber));
      const dateKey = date.toISOString().slice(0, 10);
      cells.push({
        dateKey,
        dayNumber,
        isCurrentMonth: false,
        events: eventsByDate.get(dateKey) ?? [],
      });
    }

    for (let dayNumber = 1; dayNumber <= daysInMonth; dayNumber++) {
      const date = new Date(Date.UTC(year, monthIndex, dayNumber));
      const dateKey = date.toISOString().slice(0, 10);
      cells.push({
        dateKey,
        dayNumber,
        isCurrentMonth: true,
        events: eventsByDate.get(dateKey) ?? [],
      });
    }

    const remaining = (7 - (cells.length % 7)) % 7;
    for (let dayNumber = 1; dayNumber <= remaining; dayNumber++) {
      const date = new Date(Date.UTC(year, monthIndex + 1, dayNumber));
      const dateKey = date.toISOString().slice(0, 10);
      cells.push({
        dateKey,
        dayNumber,
        isCurrentMonth: false,
        events: eventsByDate.get(dateKey) ?? [],
      });
    }

    return cells;
  }, [events, monthIndex, year]);

  const handlePrevMonth = () => {
    setMonthIndex((prev) => {
      if (prev === 0) {
        setYear((y) => y - 1);
        return 11;
      }
      return prev - 1;
    });
  };

  const handleNextMonth = () => {
    setMonthIndex((prev) => {
      if (prev === 11) {
        setYear((y) => y + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  const handleToday = () => {
    setYear(initialYear);
    setMonthIndex(initialMonth);
  };

  return (
    <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">
          {MONTHS[monthIndex]} {year}
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrevMonth}
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            {CALENDAR_TEXT.previousMonth}
          </button>
          <button
            type="button"
            onClick={handleToday}
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            {CALENDAR_TEXT.today}
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            {CALENDAR_TEXT.nextMonth}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted-foreground">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((cell) => {
          const isToday = cell.dateKey === todayKey;
          const hasEvents = cell.events.length > 0;
          return (
            <div
              key={cell.dateKey}
              className={cn(
                'min-h-[72px] rounded-md border border-border p-1.5 text-sm',
                !cell.isCurrentMonth && 'text-muted-foreground opacity-50',
                isToday && 'border-primary',
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    'inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium',
                    isToday && 'bg-primary text-primary-foreground',
                  )}
                >
                  {cell.dayNumber}
                </span>
                {hasEvents && (
                  <span className="h-2 w-2 rounded-full bg-primary" />
                )}
              </div>
              <div className="mt-1 space-y-1">
                {cell.events.map((ev, index) => (
                  <div
                    key={ev.id ?? `${cell.dateKey}-${index}`}
                    className="truncate rounded bg-primary/10 px-1 py-0.5 text-[11px]"
                    title={ev.title}
                  >
                    {ev.title}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

