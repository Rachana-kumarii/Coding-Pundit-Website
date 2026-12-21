import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarDays, Clock3, ExternalLink, MapPin } from 'lucide-react';

import { ContentColumn } from '@/components';
import {
  EVENT_CATEGORIES,
  EVENT_RUNNING_LABEL,
  EventRegistration,
  EventShareActions,
  formatEventDate,
  getEventBySlug,
  isRunningEvent,
  isUpcomingEvent,
} from '@/features/events';

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  return event ? { title: event.title, description: event.summary } : { title: 'Event not found' };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) notFound();

  const isOpen = isUpcomingEvent(event);
  const statusLabel = isRunningEvent(event)
    ? EVENT_RUNNING_LABEL
    : isOpen
      ? 'Upcoming'
      : 'Completed';
  const category = EVENT_CATEGORIES.find((item) => item.value === event.category);

  return (
    <ContentColumn className="py-10 sm:py-14">
      <Link
        href="/events"
        className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-2 text-sm font-medium"
      >
        <ArrowLeft className="size-4" />
        Back to events
      </Link>

      <article className="border-border bg-card mx-auto max-w-3xl rounded-2xl border p-6 sm:p-10">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {category && (
            <span className="bg-primary/10 text-primary rounded-md px-2.5 py-1 text-xs font-semibold">
              {category.label}
            </span>
          )}
          <span className="text-muted-foreground text-xs font-medium">{statusLabel}</span>
        </div>

        <h1 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
          {event.title}
        </h1>
        <p className="text-muted-foreground mt-4 text-base leading-7">{event.summary}</p>

        <div className="border-border text-muted-foreground mt-8 grid gap-4 border-y py-6 text-sm sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <CalendarDays className="text-primary mt-0.5 size-4 shrink-0" />
            <div>
              <p className="text-foreground font-medium">Start date</p>
              <time dateTime={event.startsAt}>{formatEventDate(event.startsAt)}</time>
            </div>
          </div>
          {event.endsAt && (
            <div className="flex items-start gap-3">
              <Clock3 className="text-primary mt-0.5 size-4 shrink-0" />
              <div>
                <p className="text-foreground font-medium">End date</p>
                <time dateTime={event.endsAt}>{formatEventDate(event.endsAt)}</time>
              </div>
            </div>
          )}
          <div className="flex items-start gap-3 sm:col-span-2">
            <MapPin className="text-primary mt-0.5 size-4 shrink-0" />
            <div>
              <p className="text-foreground font-medium">Location</p>
              <p>{event.location}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 whitespace-pre-wrap text-sm leading-7">{event.description}</div>

        <div className="border-border mt-8 border-t pt-6">
          <h2 className="mb-3 text-sm font-semibold">Share this event</h2>
          <EventShareActions title={event.title} slug={event.slug} />
        </div>

        <EventRegistration eventId={event.id} isOpen={isOpen} />

        {isOpen && event.registrationUrl && (
          <a
            href={event.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-muted text-foreground mt-4 inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold hover:opacity-90"
          >
            External registration
            <ExternalLink className="size-4" />
          </a>
        )}
      </article>
    </ContentColumn>
  );
}
