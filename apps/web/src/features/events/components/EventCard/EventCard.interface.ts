import type { Event } from '../../interfaces/event.interface';

export interface EventCardProps {
  event: Event;
  isUpcoming: boolean;
  isRunning?: boolean;
  showRegistration?: boolean;
}
