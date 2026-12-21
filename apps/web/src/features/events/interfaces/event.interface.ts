import type { EventCategory } from '../types/event.types';

export interface Event {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: EventCategory;
  startsAt: string;
  endsAt: string | null;
  location: string;
  coverImageUrl: string | null;
}
