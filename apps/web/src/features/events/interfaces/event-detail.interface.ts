import type { Event } from './event.interface';

export interface EventDetail extends Event {
  description: string;
  endsAt: string | null;
  registrationUrl: string | null;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  createdById: string;
}
