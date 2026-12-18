import type { EventCategory } from '../types/event.types';

export interface Event {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: EventCategory;
  startsAt: string;
  location: string;
  coverImageUrl: string | null;
  type?: string;
  audience?: string;
  seatsLeft?: number;
  registrationOpen?: boolean;
  registrationUrl?: string;
  detailsUrl?: string;
}
