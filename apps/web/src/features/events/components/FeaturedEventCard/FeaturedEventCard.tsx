import Link from 'next/link';

import { Badge, buttonVariants, Card } from '@pundit/ui';

import { EVENT_CATEGORIES, EVENT_RUNNING_LABEL } from '../../constants/event.constants';
import { formatEventDate } from '../../lib/format-event-date';

import type { FeaturedEventCardProps } from './FeaturedEventCard.interface';

export function FeaturedEventCard({
  event,
  isUpcoming,
  isRunning = false,
}: FeaturedEventCardProps) {
  const category = EVENT_CATEGORIES.find((item) => item.value === event.category);
  const isFull = event.seatsLeft === 0;
  const isOpen = isUpcoming && !isFull;
  const closedLabel = isUpcoming ? 'Seats full' : 'Registration closed';

  const details = [
    { label: isRunning ? 'Started' : 'Date and time', value: formatEventDate(event.startsAt) },
    { label: 'Ends', value: isRunning && event.endsAt ? formatEventDate(event.endsAt) : undefined },
    { label: 'Venue', value: event.location },
    { label: 'Who can join', value: event.audience },
    { label: 'Seats left', value: event.seatsLeft },
  ].filter(({ value }) => value !== undefined);

  return (
    <Card className="flex flex-col gap-5 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {isRunning && <Badge variant="primary">{EVENT_RUNNING_LABEL}</Badge>}
          {category && <Badge variant="secondary">{category.label}</Badge>}
        </div>
        <Badge variant={isOpen ? 'primary' : 'outline'}>
          {isOpen ? 'Registration open' : closedLabel}
        </Badge>
      </div>

      <div>
        <h3 className="font-display text-foreground break-words text-2xl font-semibold tracking-tight sm:text-3xl">
          {event.title}
        </h3>
        <p className="text-muted-foreground mt-3 leading-7">{event.summary}</p>
      </div>

      <dl className="border-border grid gap-4 border-y py-5 sm:grid-cols-2">
        {details.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-muted-foreground text-xs">{label}</dt>
            <dd className="text-foreground mt-1 text-sm font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-3 sm:flex-row">
        {isOpen && (
          <Link href={`/events/${event.slug}#registration`} className={buttonVariants()}>
            Register
          </Link>
        )}
        <Link href={`/events/${event.slug}`} className={buttonVariants({ variant: 'outline' })}>
          View details
        </Link>
      </div>
    </Card>
  );
}
