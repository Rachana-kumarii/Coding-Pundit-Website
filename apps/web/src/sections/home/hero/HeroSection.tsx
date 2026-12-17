import { siteConfig } from '@/config';
import { getGalleryPhotos } from '@/features/gallery';

import { HeroView } from './HeroSection.view';

export async function HeroSection() {
  const photo = (await getGalleryPhotos()).find((item) => item.kind === 'photo');

  return (
    <HeroView
      name={siteConfig.name}
      tagline={siteConfig.tagline}
      description={siteConfig.description}
      photo={photo ?? null}
    />
  );
}
