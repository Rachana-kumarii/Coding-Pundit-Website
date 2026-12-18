import { FeaturedEventCard } from '../../features/events/components';
import { placeholderEvents } from '../../features/events/data/events.data';

export function FeaturedEventSection() {
  const event = placeholderEvents.find((item) => item.slug === 'dsa-sprint-round-1');

  if (!event) return null;

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10">
      <h2 className="mb-4 text-2xl font-bold">Featured event</h2>
      <FeaturedEventCard event={event} />
    </section>
  );
}
