import { getAllEvents } from '@/features/events';
import { CalendarSectionView } from './CalendarSection.view';

export async function CalendarSection() {
  const events = await getAllEvents();
  return <CalendarSectionView events={events} />;
}
