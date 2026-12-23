import Link from 'next/link';
import { ArrowUpRight, Clock, MapPin } from 'lucide-react';

import { Badge, Card, cn } from '@pundit/ui';

import { EVENT_CATEGORIES, EVENT_RUNNING_LABEL } from '../../constants/event.constants';
import { formatEventDate } from '../../lib/format-event-date';
import { getEventDateParts } from '../../lib/get-event-date-parts';
import { EventRegistration } from '../EventRegistration';

import type { EventCardProps } from './EventCard.interface';

export function EventCard({
  event,
  isUpcoming,
  isRunning = false,
  showRegistration = false,
}: EventCardProps) {
  const { day, month } = getEventDateParts(event.startsAt);
  const category = EVENT_CATEGORIES.find((item) => item.value === event.category);

  return (
    <Card className="hover:border-primary/40 group relative flex h-full flex-col overflow-hidden transition-colors">
      <Link
        href={`/events/${event.slug}`}
        className="focus-visible:outline-primary rounded-card flex flex-1 flex-col focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        <div className="flex items-start gap-5 p-6">
          <div
            className={cn(
              'flex w-16 shrink-0 flex-col items-center rounded-2xl py-2.5 transition-colors duration-500',
              isUpcoming
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-foreground group-hover:bg-secondary',
            )}
          >
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] opacity-80">
              {month}
            </span>
            <span className="font-display text-3xl font-semibold tabular-nums leading-none">
              {day}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={isUpcoming ? 'primary' : 'outline'}>
                {isRunning ? EVENT_RUNNING_LABEL : isUpcoming ? 'Upcoming' : 'Completed'}
              </Badge>
              {category && <Badge variant="secondary">{category.label}</Badge>}
            </div>
            <h3 className="text-foreground mt-3 text-lg font-semibold leading-snug tracking-tight">
              {event.title}
            </h3>
          </div>

          <ArrowUpRight className="text-muted-foreground group-hover:text-primary size-5 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>

        <p className="text-muted-foreground flex-1 px-6 text-sm leading-6">{event.summary}</p>

        <div className="border-border text-muted-foreground mt-6 flex flex-col gap-2 border-t px-6 py-4 text-sm">
          <span className="flex items-center gap-2">
            <Clock className="text-primary size-4 shrink-0" />
            {isRunning && event.endsAt ? (
              <span>
                Ends <time dateTime={event.endsAt}>{formatEventDate(event.endsAt)}</time>
              </span>
            ) : (
              <time dateTime={event.startsAt}>{formatEventDate(event.startsAt)}</time>
            )}
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="text-primary size-4 shrink-0" />
            {event.location}
          </span>
        </div>
      </Link>

      {showRegistration && isUpcoming && (
        <div className="px-6 pb-6 pt-2">
          <EventRegistration eventId={event.id} compact />
        </div>
      )}
    </Card>
  );
}
