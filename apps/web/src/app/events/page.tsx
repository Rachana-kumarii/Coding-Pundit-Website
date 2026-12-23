import type { Metadata } from 'next';

import { CalendarSection } from '@/sections/events/calendar';
import { FeaturedEventSection } from '@/sections/events/featured-event';
import { FilterBarSection } from '@/sections/events/filter-bar';

export const metadata: Metadata = {
  title: 'Events',
  description: 'Workshops, contests and talks from Coding Pundit.',
};

export const revalidate = 3600;

export default function EventsPage() {
  return (
    <FilterBarSection calendar={<CalendarSection />}>
      <FeaturedEventSection />
    </FilterBarSection>
  );
}
