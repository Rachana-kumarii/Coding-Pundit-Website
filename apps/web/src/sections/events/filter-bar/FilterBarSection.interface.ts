import type { ReactNode } from 'react';

import type { Event } from '@/features/events';
import type { GalleryPhoto } from '@/features/gallery';

export interface FilterBarEventItem {
  event: Event;
  isUpcoming: boolean;
  isRunning: boolean;
}

export interface FilterBarViewProps {
  items: FilterBarEventItem[];
  photos: GalleryPhoto[];
  calendar?: ReactNode;
}

export interface FilterBarSectionProps {
  children?: ReactNode;
  calendar?: ReactNode;
}
