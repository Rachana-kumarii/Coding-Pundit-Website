import { getAllEvents, getEventDateKey } from '@/features/events';

import { CalendarView } from './CalendarSection.view';

export async function CalendarSection() {
  const events = await getAllEvents().catch(() => []);

  if (events.length === 0) return null;

  return <CalendarView events={events} serverTodayKey={getEventDateKey(new Date())} />;
}
