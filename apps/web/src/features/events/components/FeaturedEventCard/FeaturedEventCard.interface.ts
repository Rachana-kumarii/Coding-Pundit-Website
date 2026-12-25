import type { Event } from '../../interfaces/event.interface';

export interface FeaturedEvent extends Event {
  audience?: string;
  seatsLeft?: number;
}

export interface FeaturedEventCardProps {
  event: FeaturedEvent;
  isUpcoming: boolean;
  isRunning?: boolean;
}
