import { PageHeader } from '@/components';
import { EventsNav, getAllEvents, isRunningEvent, isUpcomingEvent } from '@/features/events';
import { getGalleryPhotos } from '@/features/gallery';

import {
  FILTER_BAR_SECTION_DESCRIPTION,
  FILTER_BAR_SECTION_EYEBROW,
  FILTER_BAR_SECTION_HEADING,
} from './FilterBarSection.constants';
import type { FilterBarEventItem, FilterBarSectionProps } from './FilterBarSection.interface';
import { FilterBarView } from './FilterBarSection.view';

export async function FilterBarSection({ children, calendar }: FilterBarSectionProps) {
  const events = await getAllEvents().catch(() => []);
  const photos = await getGalleryPhotos(4);

  const items: FilterBarEventItem[] = events.map((event) => ({
    event,
    isUpcoming: isUpcomingEvent(event),
    isRunning: isRunningEvent(event),
  }));

  return (
    <>
      <PageHeader
        size="compact"
        eyebrow={FILTER_BAR_SECTION_EYEBROW}
        title={FILTER_BAR_SECTION_HEADING}
        description={FILTER_BAR_SECTION_DESCRIPTION}
      >
        <EventsNav activeTab="events" />
      </PageHeader>
      {children}
      <FilterBarView items={items} photos={photos} calendar={calendar} />
    </>
  );
}
