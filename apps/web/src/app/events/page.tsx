import type { Metadata } from 'next';
import { FeaturedEventSection } from '@/sections/events/featured-event';
import { FilterBarSection } from '@/sections/events/filter-bar';
import { CalendarSection } from '@/components/sections/events/calendar/CalendarSection';

export const metadata: Metadata = {
  title: 'Events',
  description: 'Workshops, contests and talks from Coding Pundit.',
};

export const revalidate = 3600;

export default function EventsPage() {
  return (
    <>
      <FilterBarSection>
        <FeaturedEventSection />
      </FilterBarSection>

      <section className="mx-auto mt-8 w-full max-w-6xl px-4 pb-12">
        <CalendarSection />
      </section>
    </>
  );
}
