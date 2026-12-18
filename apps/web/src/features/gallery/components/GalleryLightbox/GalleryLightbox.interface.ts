import type { ReactNode } from 'react';

import type { GalleryPhoto } from '../../interfaces/gallery-photo.interface';

export interface GalleryLightboxProps {
  photos: GalleryPhoto[];
  children: ReactNode;
}

export type GalleryTriggerProps = {
  index: number;
} & (
  | { title: string; children?: never; className?: never }
  | { title?: never; children: ReactNode; className?: string }
);
