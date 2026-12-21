'use client';

import React, { useMemo, useState } from 'react';

export interface CalendarEventItem {
  id?: string | number;
  title: string;
  date: string; // ISO or YYYY-MM-DD
  time?: string;
  location?: string;
  category?: string;
}

interface EventsCalendarProps {
  events?: CalendarEventItem[];
  className?: string;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseEventDateKey(raw: string): string | null {
  if (!raw) return null;
  const isoMatch = raw.match(/^(\d{4}-\d{2}-\d{2})/);
  if (isoMatch) return isoMatch[1] ?? null;
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return null;
  return toDateKey(parsed);
}

export function EventsCalendar({ events = [], className = '' }: EventsCalendarProps) {
  const today = useMemo(() => new Date(), []);
  const todayKey = toDateKey(today);

  const [viewDate, setViewDate] = useState<Date>(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedKey, setSelectedKey] = useState<string>(todayKey);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEventItem[]>();
    for (const ev of events) {
      const key = parseEventDateKey(ev.date);
      if (!key) continue;
      const list = map.get(key) ?? [];
      list.push(ev);
      map.set(key, list);
    }
    return map;
  }, [events]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = useMemo(() => {
    const items: Array<{ key: string | null; day: number | null }> = [];
    for (let i = 0; i < firstWeekday; i++) {
      items.push({ key: null, day: null });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(year, month, day);
      items.push({ key: toDateKey(dateObj), day });
    }
    return items;
  }, [firstWeekday, daysInMonth, year, month]);

  const monthLabel = viewDate.toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  const todaysEvents = eventsByDate.get(todayKey) ?? [];
  const selectedEvents = eventsByDate.get(selectedKey) ?? [];

  const goPrevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const goNextMonth = () => setViewDate(new Date(year, month + 1, 1));

  return (
    <section
      aria-label="Events calendar"
      className={`w-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 ${className}`}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Month View */}
        <div className="lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">{monthLabel}</h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrevMonth}
                aria-label="Previous month"
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));
                  setSelectedKey(todayKey);
                }}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Today
              </button>
              <button
                type="button"
                onClick={goNextMonth}
                aria-label="Next month"
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Next
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-slate-500">
            {WEEKDAYS.map((day) => (
              <div key={day} className="py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {cells.map((cell, idx) => {
              if (!cell.key || !cell.day) {
                return <div key={`empty-${idx}`} className="h-11 sm:h-12" />;
              }
              const dayEvents = eventsByDate.get(cell.key) ?? [];
              const hasEvents = dayEvents.length > 0;
              const isToday = cell.key === todayKey;
              const isSelected = cell.key === selectedKey;

              return (
                <button
                  key={cell.key}
                  type="button"
                  onClick={() => setSelectedKey(cell.key!)}
                  className={[
                    'relative flex h-11 flex-col items-center justify-center rounded-lg border text-sm transition sm:h-12',
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : isToday
                        ? 'border-blue-500 bg-blue-50 font-semibold text-blue-900'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50',
                  ].join(' ')}
                >
                  <span>{cell.day}</span>
                  {hasEvents && (
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                        isSelected ? 'bg-amber-300' : 'bg-blue-600'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Today's Events + Selected Day */}
        <aside className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
              Today&apos;s Events
            </h3>
            {todaysEvents.length === 0 ? (
              <p className="mt-2 text-sm text-slate-500">No events scheduled today.</p>
            ) : (
              <ul className="mt-2 space-y-2">
                {todaysEvents.map((ev, i) => (
                  <li
                    key={ev.id ?? `${ev.title}-${i}`}
                    className="rounded-md border border-slate-200 bg-white p-2.5 text-sm"
                  >
                    <p className="font-medium text-slate-900">{ev.title}</p>
                    {(ev.time || ev.location) && (
                      <p className="mt-0.5 text-xs text-slate-500">
                        {[ev.time, ev.location].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {selectedKey !== todayKey && (
            <div className="border-t border-slate-200 pt-3">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Selected Date ({selectedKey})
              </h4>
              {selectedEvents.length === 0 ? (
                <p className="mt-1.5 text-xs text-slate-500">No events on this day.</p>
              ) : (
                <ul className="mt-1.5 space-y-1.5">
                  {selectedEvents.map((ev, i) => (
                    <li
                      key={ev.id ?? `${ev.title}-sel-${i}`}
                      className="rounded-md border border-slate-200 bg-white p-2 text-xs"
                    >
                      <p className="font-medium text-slate-900">{ev.title}</p>
                      {(ev.time || ev.location) && (
                        <p className="text-slate-500">
                          {[ev.time, ev.location].filter(Boolean).join(' · ')}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}

export default EventsCalendar;
