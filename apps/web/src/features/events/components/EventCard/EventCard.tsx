import Link from 'next/link';
import { ArrowUpRight, Clock, MapPin } from 'lucide-react';

import { Badge, Card, cn } from '@pundit/ui';

import { EVENT_CATEGORIES } from '../../constants/event.constants';
import { formatEventDate } from '../../lib/format-event-date';
import { getEventDateParts } from '../../lib/get-event-date-parts';

import type { EventCardProps } from './EventCard.interface';

export function EventCard({ event, isUpcoming }: EventCardProps) {
  const { day, month } = getEventDateParts(event.startsAt);
  const category = EVENT_CATEGORIES.find((item) => item.value === event.category);

  return (
    <Link
      href={`/events/${event.slug}`}
      className="focus-visible:outline-primary group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <Card className="hover:border-primary/40 group relative h-full overflow-hidden transition-colors">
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
                {isUpcoming ? 'Upcoming' : 'Completed'}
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
            <time dateTime={event.startsAt}>{formatEventDate(event.startsAt)}</time>
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="text-primary size-4 shrink-0" />
            {event.location}
          </span>
        </div>
      </Card>
    </Link>
  );
}
type FeaturedEvent = EventCardProps['event'] & {
  type?: string;
  audience?: string;
  seatsLeft?: number;
  registrationOpen?: boolean;
  registrationUrl?: string;
  detailsUrl?: string;
};

export function FeaturedEventCard({ event }: { event: FeaturedEvent }) {
  const isFull = event.seatsLeft === 0;
  const isOpen = event.registrationOpen === true && !isFull;
  const status = isFull ? 'Seats full' : isOpen ? 'Registration open' : 'Registration closed';

  const time = new Date(event.startsAt).toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  });

  const details = [
    ['Date', formatEventDate(event.startsAt)],
    ['Time', time],
    ['Venue', event.location],
    ['Who can join', event.audience ?? 'To be announced'],
    ['Seats left', event.seatsLeft ?? 'To be announced'],
  ];

  return (
    <article className="rounded-card border-border flex w-full flex-col gap-4 border bg-slate-900 p-5 shadow-md sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="text-slate-300">{event.type ?? 'Event'}</span>
        <span
          className={`rounded-full px-3 py-1 font-medium ${isOpen ? 'bg-green-200 text-green-900' : 'bg-red-200 text-red-900'}`}
        >
          {status}
        </span>
      </div>

      <h3 className="break-words text-2xl font-bold text-white sm:text-3xl">{event.title}</h3>
      <p className="text-slate-300">{event.summary}</p>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-slate-400">{label}</dt>
            <dd className="text-sm font-medium text-white">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-3 sm:flex-row">
        {isOpen && event.registrationUrl ? (
          <a
            href={event.registrationUrl}
            className="rounded-lg bg-white px-5 py-3 text-center font-semibold text-slate-900"
          >
            Register
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="rounded-lg bg-slate-700 px-5 py-3 font-semibold text-slate-400"
          >
            Register
          </button>
        )}
        {event.detailsUrl && (
          <a
            href={event.detailsUrl}
            className="rounded-lg border border-slate-500 px-5 py-3 text-center font-semibold text-white"
          >
            View details
          </a>
        )}
      </div>
    </article>
  );
}
