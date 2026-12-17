import type { Event } from '@/features/events';

export interface FilterBarEventItem {
  event: Event;
  isUpcoming: boolean;
}

export interface FilterBarViewProps {
  items: FilterBarEventItem[];
}
