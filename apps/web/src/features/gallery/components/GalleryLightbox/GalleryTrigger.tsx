'use client';

import { Maximize2 } from 'lucide-react';
import { useContext } from 'react';

import { GalleryLightboxContext } from './GalleryLightbox.context';
import type { GalleryTriggerProps } from './GalleryLightbox.interface';

export function GalleryTrigger({ index, title, children, className }: GalleryTriggerProps) {
  const openPhoto = useContext(GalleryLightboxContext);

  if (children) {
    return (
      <button type="button" onClick={() => openPhoto(index)} className={className}>
        {children}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-label={`Open photo: ${title}`}
      onClick={() => openPhoto(index)}
      className="focus-visible:ring-primary group/photo absolute inset-0 z-10 cursor-zoom-in rounded-[inherit] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset"
    >
      <span className="bg-ink/70 text-ink-foreground absolute right-3 top-3 flex size-9 items-center justify-center rounded-full backdrop-blur transition-transform duration-300 group-hover/photo:scale-110">
        <Maximize2 className="size-4" />
      </span>
    </button>
  );
}
