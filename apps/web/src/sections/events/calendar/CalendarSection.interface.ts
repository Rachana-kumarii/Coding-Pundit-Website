import type { Event } from '@/features/events';

export interface CalendarViewProps {
  events: Event[];
  serverTodayKey: string;
}

export interface CalendarDayPanelProps {
  heading: string;
  events: Event[];
  nextEvent: Event | null;
}

export interface CalendarMonth {
  year: number;
  monthIndex: number;
}
