import type { GalleryPhoto } from '@/features/gallery';

export interface HeroViewProps {
  name: string;
  tagline: string;
  description: string;
  photo: GalleryPhoto | null;
}
