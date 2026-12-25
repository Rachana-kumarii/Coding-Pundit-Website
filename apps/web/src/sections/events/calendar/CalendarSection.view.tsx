'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState, useSyncExternalStore } from 'react';

import { buttonVariants, cn } from '@pundit/ui';

import { type Event, getEventDateKey } from '@/features/events';

import { CalendarDayPanel } from './CalendarDayPanel';
import {
  buildMonthGrid,
  formatDayLabel,
  formatMonthLabel,
  getDayNumber,
  getMonthOfKey,
} from './calendar-dates';
import {
  CALENDAR_DAY_EVENTS_HEADING,
  CALENDAR_DESCRIPTION,
  CALENDAR_EVENT_COUNT_PLURAL,
  CALENDAR_EVENT_COUNT_SINGULAR,
  CALENDAR_HEADING,
  CALENDAR_LEGEND_EVENT_DAY,
  CALENDAR_LEGEND_TODAY,
  CALENDAR_NEXT_MONTH_LABEL,
  CALENDAR_PREVIOUS_MONTH_LABEL,
  CALENDAR_TODAY_EVENTS_HEADING,
  CALENDAR_TODAY_LABEL,
  CALENDAR_WEEKDAYS,
} from './CalendarSection.constants';
import type { CalendarViewProps } from './CalendarSection.interface';

const subscribeToNothing = () => () => {};

export function CalendarView({ events, serverTodayKey }: CalendarViewProps) {
  const todayKey = useSyncExternalStore(
    subscribeToNothing,
    () => getEventDateKey(new Date()),
    () => serverTodayKey,
  );
  const [monthOffset, setMonthOffset] = useState(0);
  const [pickedKey, setPickedKey] = useState<string | null>(null);

  const eventsByDay = useMemo(() => {
    const grouped = new Map<string, Event[]>();
    const sorted = [...events].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
    for (const event of sorted) {
      const key = getEventDateKey(event.startsAt);
      grouped.set(key, [...(grouped.get(key) ?? []), event]);
    }
    return grouped;
  }, [events]);

  const selectedKey = pickedKey ?? todayKey;
  const month = getMonthOfKey(todayKey, monthOffset);
  const cells = buildMonthGrid(month);
  const selectedEvents = eventsByDay.get(selectedKey) ?? [];
  const nextEventKey = [...eventsByDay.keys()].find((key) => key > selectedKey);
  const nextEvent = nextEventKey ? (eventsByDay.get(nextEventKey)?.[0] ?? null) : null;
  const heading =
    selectedKey === todayKey
      ? CALENDAR_TODAY_EVENTS_HEADING
      : `${CALENDAR_DAY_EVENTS_HEADING} ${formatDayLabel(selectedKey)}`;

  const goToToday = () => {
    setMonthOffset(0);
    setPickedKey(null);
  };

  return (
    <section aria-labelledby="events-calendar-heading">
      <h2
        id="events-calendar-heading"
        className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        {CALENDAR_HEADING}
      </h2>
      <p className="text-muted-foreground mb-6 mt-2 text-sm">{CALENDAR_DESCRIPTION}</p>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="rounded-card border-border bg-card border p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-lg font-semibold" aria-live="polite">
              {formatMonthLabel(month)}
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMonthOffset((offset) => offset - 1)}
                aria-label={CALENDAR_PREVIOUS_MONTH_LABEL}
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={goToToday}
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                {CALENDAR_TODAY_LABEL}
              </button>
              <button
                type="button"
                onClick={() => setMonthOffset((offset) => offset + 1)}
                aria-label={CALENDAR_NEXT_MONTH_LABEL}
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          <div className="text-muted-foreground grid grid-cols-7 gap-1 text-center text-xs font-medium">
            {CALENDAR_WEEKDAYS.map((weekday) => (
              <span key={weekday} className="py-2">
                {weekday}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {cells.map((dateKey, index) => {
              if (!dateKey) return <span key={`blank-${index}`} aria-hidden />;

              const dayEvents = eventsByDay.get(dateKey) ?? [];
              const hasEvents = dayEvents.length > 0;
              const isToday = dateKey === todayKey;
              const isSelected = dateKey === selectedKey;
              const countLabel =
                dayEvents.length === 1
                  ? CALENDAR_EVENT_COUNT_SINGULAR
                  : CALENDAR_EVENT_COUNT_PLURAL;

              return (
                <button
                  key={dateKey}
                  type="button"
                  onClick={() => setPickedKey(dateKey)}
                  aria-pressed={isSelected}
                  aria-label={`${formatDayLabel(dateKey)}${hasEvents ? `, ${dayEvents.length} ${countLabel}` : ''}`}
                  className={cn(
                    'relative flex h-10 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg text-sm tabular-nums transition sm:h-12',
                    hasEvents
                      ? 'bg-primary/10 text-foreground font-semibold'
                      : 'text-muted-foreground hover:bg-muted',
                    isToday && 'ring-primary ring-1 ring-inset',
                    isSelected && 'bg-primary text-primary-foreground hover:bg-primary',
                  )}
                >
                  {getDayNumber(dateKey)}
                  {hasEvents && (
                    <span
                      className={cn(
                        'size-1.5 rounded-full',
                        isSelected ? 'bg-primary-foreground' : 'bg-primary',
                      )}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="text-muted-foreground mt-4 flex flex-wrap gap-4 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="bg-primary size-2 rounded-full" />
              {CALENDAR_LEGEND_EVENT_DAY}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="ring-primary size-2 rounded-full ring-1" />
              {CALENDAR_LEGEND_TODAY}
            </span>
          </div>
        </div>

        <CalendarDayPanel heading={heading} events={selectedEvents} nextEvent={nextEvent} />
      </div>
    </section>
  );
}
