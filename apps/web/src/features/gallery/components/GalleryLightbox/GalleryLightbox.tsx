'use client';

import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import { type KeyboardEvent, type MouseEvent, useCallback, useRef, useState } from 'react';

import { GalleryLightboxContext } from './GalleryLightbox.context';
import type { GalleryLightboxProps } from './GalleryLightbox.interface';

const CONTROL_CLASSES =
  'bg-white/10 hover:bg-white/20 focus-visible:ring-white flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2';

export function GalleryLightbox({ photos, children }: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const openPhoto = useCallback((nextIndex: number) => {
    setIndex(nextIndex);
    dialogRef.current?.showModal();
  }, []);

  const photo = index === null ? undefined : photos[index];
  const hasMany = photos.length > 1;

  function move(step: number) {
    setIndex((current) =>
      current === null ? current : (current + step + photos.length) % photos.length,
    );
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (!hasMany) return;
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'ArrowLeft') move(-1);
  }

  function closeOnBackdrop(event: MouseEvent) {
    if (event.target === event.currentTarget) dialogRef.current?.close();
  }

  return (
    <GalleryLightboxContext.Provider value={openPhoto}>
      {children}
      <dialog
        ref={dialogRef}
        aria-label={photo?.title ?? 'Photo'}
        onClose={() => setIndex(null)}
        onKeyDown={handleKeyDown}
        className="bg-ink/95 text-ink-foreground fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden backdrop:bg-transparent"
      >
        {photo && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 p-4 sm:px-6">
              <p className="min-w-0 truncate font-medium">{photo.title}</p>
              <button
                type="button"
                aria-label="Close photo"
                onClick={() => dialogRef.current?.close()}
                className={CONTROL_CLASSES}
              >
                <X className="size-5" />
              </button>
            </div>
            <div
              onClick={closeOnBackdrop}
              className="flex min-h-0 flex-1 cursor-zoom-out items-center justify-center px-4"
            >
              <Image
                key={photo.id}
                src={photo.imageUrl}
                alt={photo.title}
                width={1920}
                height={1440}
                sizes="100vw"
                className="motion-safe:animate-fade-in h-auto max-h-full w-auto max-w-full cursor-default rounded-xl object-contain"
              />
            </div>
            <div className="flex h-20 items-center justify-center gap-5">
              {hasMany && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => move(-1)}
                    className={CONTROL_CLASSES}
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <p className="font-mono text-xs tabular-nums" aria-live="polite">
                    {(index ?? 0) + 1} / {photos.length}
                  </p>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => move(1)}
                    className={CONTROL_CLASSES}
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </GalleryLightboxContext.Provider>
  );
}
