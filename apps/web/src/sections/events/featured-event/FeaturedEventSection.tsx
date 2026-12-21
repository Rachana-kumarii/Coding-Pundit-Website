import { ContentColumn } from '@/components';
import {
  FeaturedEventCard,
  getUpcomingEvents,
  isRunningEvent,
  isUpcomingEvent,
} from '@/features/events';

import { FEATURED_EVENT_SECTION_HEADING } from './FeaturedEventSection.constants';

export async function FeaturedEventSection() {
  const [event] = await getUpcomingEvents(1).catch(() => []);

  if (!event) return null;

  return (
    <ContentColumn className="pt-12 sm:pt-16">
      <h2 className="font-display mb-6 text-2xl font-semibold tracking-tight sm:text-3xl">
        {FEATURED_EVENT_SECTION_HEADING}
      </h2>
      <FeaturedEventCard
        event={event}
        isUpcoming={isUpcomingEvent(event)}
        isRunning={isRunningEvent(event)}
      />
    </ContentColumn>
  );
}
