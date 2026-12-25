import Link from 'next/link';
import { ArrowRight, CalendarX, MapPin } from 'lucide-react';

import { formatEventDate } from '@/features/events';

import { CALENDAR_EMPTY_DAY_MESSAGE, CALENDAR_NEXT_EVENT_LABEL } from './CalendarSection.constants';
import type { CalendarDayPanelProps } from './CalendarSection.interface';

export function CalendarDayPanel({ heading, events, nextEvent }: CalendarDayPanelProps) {
  return (
    <div className="rounded-card border-border bg-card border p-4 sm:p-6" aria-live="polite">
      <h3 className="font-display text-lg font-semibold">{heading}</h3>
      {events.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {events.map((event) => (
            <li key={event.id}>
              <Link
                href={`/events/${event.slug}`}
                className="border-border hover:border-primary/40 hover:bg-muted/50 group block rounded-xl border p-4 transition"
              >
                <p className="font-medium group-hover:underline">{event.title}</p>
                <p className="text-muted-foreground mt-1 text-sm">
                  {formatEventDate(event.startsAt)}
                </p>
                <p className="text-muted-foreground mt-1 flex items-center gap-1.5 text-sm">
                  <MapPin className="size-3.5 shrink-0" />
                  {event.location}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 space-y-4">
          <p className="text-muted-foreground flex items-center gap-2 text-sm">
            <CalendarX className="size-4 shrink-0" />
            {CALENDAR_EMPTY_DAY_MESSAGE}
          </p>
          {nextEvent && (
            <Link
              href={`/events/${nextEvent.slug}`}
              className="border-primary/20 bg-primary/5 hover:bg-primary/10 group block rounded-xl border p-4 transition"
            >
              <p className="text-primary text-xs font-semibold uppercase tracking-wide">
                {CALENDAR_NEXT_EVENT_LABEL}
              </p>
              <p className="mt-1 flex items-center gap-2 font-medium">
                {nextEvent.title}
                <ArrowRight className="size-4 shrink-0 transition group-hover:translate-x-0.5" />
              </p>
              <p className="text-muted-foreground mt-1 text-sm">
                {formatEventDate(nextEvent.startsAt)}
              </p>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
