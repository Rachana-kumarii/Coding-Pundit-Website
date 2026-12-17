import { placeholderGallery } from '../data/gallery.data';
import type { GalleryPhoto } from '../interfaces/gallery-photo.interface';

export async function getGalleryPhotos(limit?: number): Promise<GalleryPhoto[]> {
  return placeholderGallery.slice(0, limit);
}
