import { PageHeader } from '@/components';
import { EventsNav, getAllEvents, isUpcomingEvent } from '@/features/events';
import { getGalleryPhotos } from '@/features/gallery';

import {
  FILTER_BAR_SECTION_DESCRIPTION,
  FILTER_BAR_SECTION_EYEBROW,
  FILTER_BAR_SECTION_HEADING,
} from './FilterBarSection.constants';
import type { FilterBarEventItem } from './FilterBarSection.interface';
import { FilterBarView } from './FilterBarSection.view';

export async function FilterBarSection() {
  // The page should still render its empty state and static sections when the
  // events API is unavailable (for example, when the API isn't running locally).
  const events = await getAllEvents().catch(() => []);
  const photos = await getGalleryPhotos(4);

  const items: FilterBarEventItem[] = events.map((event) => ({
    event,
    isUpcoming: isUpcomingEvent(event),
  }));

  return (
    <>
      <PageHeader
        eyebrow={FILTER_BAR_SECTION_EYEBROW}
        title={FILTER_BAR_SECTION_HEADING}
        description={FILTER_BAR_SECTION_DESCRIPTION}
      >
        <EventsNav activeTab="events" />
      </PageHeader>
      <FilterBarView items={items} photos={photos} />
    </>
  );
}
