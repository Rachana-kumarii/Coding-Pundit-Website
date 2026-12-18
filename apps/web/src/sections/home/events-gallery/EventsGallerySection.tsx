import Image from 'next/image';

import { cn } from '@pundit/ui';

import { ContentColumn, ParallaxMedia, SectionHeader, Tilt } from '@/components';
import { GalleryLightbox, GalleryTrigger, getGalleryPhotos } from '@/features/gallery';

import {
  EVENTS_GALLERY_DATE_FORMAT,
  EVENTS_GALLERY_DESCRIPTION,
  EVENTS_GALLERY_EYEBROW,
  EVENTS_GALLERY_TITLE,
} from './EventsGallerySection.constants';

export async function EventsGallerySection() {
  const photos = await getGalleryPhotos();

  if (photos.length === 0) return null;

  return (
    <section id="events-gallery" className="py-24 sm:py-32">
      <ContentColumn>
        <SectionHeader
          eyebrow={EVENTS_GALLERY_EYEBROW}
          title={EVENTS_GALLERY_TITLE}
          description={EVENTS_GALLERY_DESCRIPTION}
        />
        <GalleryLightbox photos={photos}>
          <div className="grid gap-5 lg:auto-rows-[28rem] lg:grid-cols-3">
            {photos.map((photo, index) => {
              const date = new Date(photo.takenOn).toLocaleDateString(
                'en-IN',
                EVENTS_GALLERY_DATE_FORMAT,
              );
              const tileClass =
                index === 0
                  ? 'aspect-[4/3] sm:aspect-[16/9] lg:col-span-2 lg:aspect-auto'
                  : 'lg:aspect-auto';

              if (photo.kind === 'poster') {
                return (
                  <Tilt key={photo.id} className={tileClass}>
                    <figure className="reveal rounded-card bg-ink text-ink-foreground relative flex h-full flex-col overflow-hidden p-3 shadow-2xl">
                      <div className="relative aspect-square overflow-hidden rounded-xl lg:aspect-auto lg:flex-1">
                        <Image
                          src={photo.imageUrl}
                          alt={photo.title}
                          fill
                          sizes="(min-width: 1024px) 380px, 100vw"
                          className="object-contain"
                        />
                      </div>
                      <figcaption className="px-2 pb-1 pt-4">
                        <p className="font-display font-semibold tracking-tight">{photo.title}</p>
                        <p className="text-gold mt-1 font-mono text-[0.65rem] uppercase tracking-[0.2em]">
                          {date}
                        </p>
                      </figcaption>
                      <GalleryTrigger index={index} title={photo.title} />
                    </figure>
                  </Tilt>
                );
              }

              return (
                <ParallaxMedia
                  key={photo.id}
                  className={cn('shadow-2xl', tileClass)}
                  media={
                    <Image
                      src={photo.imageUrl}
                      alt={photo.title}
                      fill
                      sizes="(min-width: 1024px) 760px, 100vw"
                      className="object-cover object-[center_75%]"
                    />
                  }
                >
                  <div className="grain pointer-events-none absolute inset-0" />
                  <figcaption className="from-ink/90 via-ink/30 text-ink-foreground absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent p-6 pt-24 sm:p-8 sm:pt-28">
                    <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                      {photo.title}
                    </p>
                    <p className="text-ink-foreground/70 mt-2 font-mono text-xs uppercase tracking-[0.2em]">
                      {date}
                    </p>
                  </figcaption>
                  <GalleryTrigger index={index} title={photo.title} />
                </ParallaxMedia>
              );
            })}
          </div>
        </GalleryLightbox>
      </ContentColumn>
    </section>
  );
}
