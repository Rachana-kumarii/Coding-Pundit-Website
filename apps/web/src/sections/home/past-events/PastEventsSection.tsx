import { ArrowRight, History } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, cn, EmptyState } from '@pundit/ui';

import { ContentColumn, ProgressLine, Reveal, SectionHeader } from '@/components';
import { EventCard, getPastEvents } from '@/features/events';

import {
  PAST_EVENTS_SECTION_EMPTY_TITLE,
  PAST_EVENTS_SECTION_EYEBROW,
  PAST_EVENTS_SECTION_HEADING,
  PAST_EVENTS_SECTION_LIMIT,
  PAST_EVENTS_SECTION_LINK_TEXT,
  PAST_EVENTS_TIMELINE_SIDE_CLASSES,
} from './PastEventsSection.constants';

export async function PastEventsSection() {
  const events = await getPastEvents(PAST_EVENTS_SECTION_LIMIT).catch(() => []);

  return (
    <section className="border-border bg-muted/60 border-y py-24 sm:py-32">
      <ContentColumn>
        <SectionHeader
          eyebrow={PAST_EVENTS_SECTION_EYEBROW}
          title={PAST_EVENTS_SECTION_HEADING}
          action={
            <Link
              href="/events"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'group rounded-full',
              )}
            >
              {PAST_EVENTS_SECTION_LINK_TEXT}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        />
        {events.length === 0 ? (
          <EmptyState icon={<History />} title={PAST_EVENTS_SECTION_EMPTY_TITLE} />
        ) : (
          <ol className="relative mx-auto flex max-w-5xl flex-col gap-10">
            <ProgressLine className="bottom-0 left-3 top-0 lg:left-1/2" />
            {events.map((event, index) => (
              <li key={event.id} className="relative grid pl-10 lg:grid-cols-2 lg:gap-20 lg:pl-0">
                <span className="border-primary bg-background ring-muted absolute left-3 top-8 size-3.5 -translate-x-1/2 rounded-full border-2 ring-4 lg:left-1/2" />
                <Reveal
                  className={PAST_EVENTS_TIMELINE_SIDE_CLASSES[index % 2 === 0 ? 'start' : 'end']}
                >
                  <div className="h-full">
                    <EventCard event={event} isUpcoming={false} />
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        )}
      </ContentColumn>
    </section>
  );
}
