import { ArrowRight, CalendarDays } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, cn } from '@pundit/ui';

import { ContentColumn, Reveal, SectionHeader, Tilt } from '@/components';
import { EventCard, getUpcomingEvents, isRunningEvent } from '@/features/events';

import {
  UPCOMING_EVENTS_SECTION_EMPTY_CTA,
  UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE,
  UPCOMING_EVENTS_SECTION_EMPTY_TITLE,
  UPCOMING_EVENTS_SECTION_EYEBROW,
  UPCOMING_EVENTS_SECTION_HEADING,
  UPCOMING_EVENTS_SECTION_LIMIT,
  UPCOMING_EVENTS_SECTION_LINK_TEXT,
} from './UpcomingEventsSection.constants';

export async function UpcomingEventsSection() {
  const events = await getUpcomingEvents(UPCOMING_EVENTS_SECTION_LIMIT).catch(() => []);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]" />

      <ContentColumn>
        <SectionHeader
          eyebrow={UPCOMING_EVENTS_SECTION_EYEBROW}
          title={UPCOMING_EVENTS_SECTION_HEADING}
          action={
            <Link
              href="/events"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'group rounded-full',
              )}
            >
              {UPCOMING_EVENTS_SECTION_LINK_TEXT}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        />

        {events.length === 0 ? (
          <div className="reveal rounded-card border-border bg-card/80 relative flex flex-col items-center overflow-hidden border px-6 py-16 text-center backdrop-blur sm:py-20">
            <div className="relative flex size-28 items-center justify-center">
              <span className="border-primary/15 absolute inset-0 rounded-full border" />
              <span className="border-primary/20 absolute inset-4 rounded-full border" />
              <span className="bg-primary text-primary-foreground shadow-primary/30 relative flex size-14 items-center justify-center rounded-2xl shadow-xl">
                <CalendarDays className="size-6" />
              </span>
            </div>

            <p className="font-display text-foreground mt-8 text-2xl font-semibold tracking-tight">
              {UPCOMING_EVENTS_SECTION_EMPTY_TITLE}
            </p>

            <p className="text-muted-foreground mt-3 max-w-md text-pretty">
              {UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE}
            </p>

            <Link href="/signup" className={cn(buttonVariants(), 'group mt-8')}>
              {UPCOMING_EVENTS_SECTION_EMPTY_CTA}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        ) : (
          <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <Tilt key={event.id} className="h-full">
                <EventCard
                  event={event}
                  isUpcoming
                  isRunning={isRunningEvent(event)}
                  showRegistration
                />
              </Tilt>
            ))}
          </Reveal>
        )}
      </ContentColumn>
    </section>
  );
}
