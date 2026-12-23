'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarSearch, Search } from 'lucide-react';
import { useState } from 'react';

import { buttonVariants, cn, EmptyState, Input } from '@pundit/ui';

import { ContentColumn } from '@/components';
import { siteConfig } from '@/config';
import { EVENT_CATEGORIES, EventCard } from '@/features/events';
import { GalleryLightbox, GalleryTrigger } from '@/features/gallery';

import {
  FILTER_BAR_ALL_CATEGORIES,
  FILTER_BAR_FIELD_CLASSES,
  FILTER_BAR_GALLERY_DESCRIPTION,
  FILTER_BAR_GALLERY_HEADING,
  FILTER_BAR_GALLERY_LINK_LABEL,
  FILTER_BAR_NO_EVENTS_MESSAGE,
  FILTER_BAR_NO_EVENTS_TITLE,
  FILTER_BAR_ORGANIZE_DESCRIPTION,
  FILTER_BAR_ORGANIZE_HEADING,
  FILTER_BAR_ORGANIZE_LINK_LABEL,
  FILTER_BAR_PAST_EVENTS_DESCRIPTION,
  FILTER_BAR_PAST_EVENTS_HEADING,
  FILTER_BAR_SECTION_EMPTY_MESSAGE,
  FILTER_BAR_SECTION_EMPTY_TITLE,
  FILTER_BAR_SECTION_SEARCH_PLACEHOLDER,
  FILTER_BAR_STATUS_OPTIONS,
  FILTER_BAR_UPCOMING_EVENTS_HEADING,
} from './FilterBarSection.constants';
import type { FilterBarEventItem, FilterBarViewProps } from './FilterBarSection.interface';
import type { FilterBarStatus } from './FilterBarSection.types';

export function FilterBarView({ items, photos, calendar }: FilterBarViewProps) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<FilterBarStatus>('all');
  const [category, setCategory] = useState<string>(FILTER_BAR_ALL_CATEGORIES.value);

  const normalizedQuery = query.trim().toLowerCase();
  const usedCategories = EVENT_CATEGORIES.filter((option) =>
    items.some(({ event }) => event.category === option.value),
  );

  const matchesSearchAndCategory = (event: FilterBarEventItem['event']) =>
    (category === FILTER_BAR_ALL_CATEGORIES.value || event.category === category) &&
    `${event.title} ${event.summary} ${event.location}`.toLowerCase().includes(normalizedQuery);

  const upcomingItems = items
    .filter(
      ({ event, isUpcoming }) =>
        isUpcoming &&
        (status === 'all' || status === 'upcoming') &&
        matchesSearchAndCategory(event),
    )
    .reverse();
  const pastItems = items.filter(
    ({ event, isUpcoming }) =>
      !isUpcoming && (status === 'all' || status === 'past') && matchesSearchAndCategory(event),
  );

  return (
    <ContentColumn className="space-y-12 py-10 sm:py-12">
      {items.length === 0 ? (
        <EmptyState
          icon={<CalendarSearch />}
          title={FILTER_BAR_NO_EVENTS_TITLE}
          description={FILTER_BAR_NO_EVENTS_MESSAGE}
        />
      ) : (
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div role="group" aria-label="Event status" className="flex gap-2">
            {FILTER_BAR_STATUS_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={status === option.value}
                onClick={() => setStatus(option.value)}
                className={buttonVariants({
                  variant: status === option.value ? 'primary' : 'outline',
                  size: 'sm',
                })}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="relative lg:ml-auto lg:w-72">
            <Search className="text-muted-foreground pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2" />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={FILTER_BAR_SECTION_SEARCH_PLACEHOLDER}
              aria-label={FILTER_BAR_SECTION_SEARCH_PLACEHOLDER}
              className="pl-11"
            />
          </div>
          {usedCategories.length > 1 && (
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Event category"
              className={cn(FILTER_BAR_FIELD_CLASSES, 'cursor-pointer lg:w-48')}
            >
              {[FILTER_BAR_ALL_CATEGORIES, ...usedCategories].map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {items.length > 0 && upcomingItems.length === 0 && pastItems.length === 0 && (
        <EmptyState
          icon={<CalendarSearch />}
          title={FILTER_BAR_SECTION_EMPTY_TITLE}
          description={FILTER_BAR_SECTION_EMPTY_MESSAGE}
        />
      )}

      {upcomingItems.length > 0 && (
        <section aria-labelledby="upcoming-events-heading">
          <h2
            id="upcoming-events-heading"
            className="font-display mb-6 text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {FILTER_BAR_UPCOMING_EVENTS_HEADING}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingItems.map(({ event, isUpcoming, isRunning }) => (
              <EventCard
                key={event.id}
                event={event}
                isUpcoming={isUpcoming}
                isRunning={isRunning}
              />
            ))}
          </div>
        </section>
      )}

      {items.length > 0 && calendar}

      {pastItems.length > 0 && (
        <section aria-labelledby="past-events-heading">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="past-events-heading"
                className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {FILTER_BAR_PAST_EVENTS_HEADING}
              </h2>
              <p className="text-muted-foreground mt-2 text-sm">
                {FILTER_BAR_PAST_EVENTS_DESCRIPTION}
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pastItems.map(({ event }) => (
              <EventCard key={event.id} event={event} isUpcoming={false} />
            ))}
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <GalleryLightbox photos={photos}>
          <section aria-labelledby="events-gallery-heading">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="events-gallery-heading"
                  className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  {FILTER_BAR_GALLERY_HEADING}
                </h2>
                <p className="text-muted-foreground mt-2 text-sm">
                  {FILTER_BAR_GALLERY_DESCRIPTION}
                </p>
              </div>
              <GalleryTrigger
                index={0}
                className="text-primary inline-flex w-fit cursor-pointer items-center gap-2 text-sm font-medium hover:underline"
              >
                {FILTER_BAR_GALLERY_LINK_LABEL} <ArrowRight className="size-4" />
              </GalleryTrigger>
            </div>
            <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
              {photos.map((photo, index) => (
                <figure
                  key={photo.id}
                  className="bg-muted relative aspect-[4/3] w-[78vw] shrink-0 snap-start overflow-hidden rounded-2xl sm:w-auto"
                >
                  <Image
                    src={photo.imageUrl}
                    alt={photo.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 78vw"
                    className="object-cover"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12 text-sm font-medium text-white">
                    {photo.title}
                  </figcaption>
                  <GalleryTrigger index={index} title={photo.title} />
                </figure>
              ))}
            </div>
          </section>
        </GalleryLightbox>
      )}

      <aside className="border-primary/20 bg-primary/5 rounded-2xl border px-6 py-8 sm:px-10 sm:py-10">
        <h2 className="font-display text-2xl font-semibold tracking-tight">
          {FILTER_BAR_ORGANIZE_HEADING}
        </h2>
        <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-6">
          {FILTER_BAR_ORGANIZE_DESCRIPTION}
        </p>
        <Link
          href={`mailto:${siteConfig.contactEmail}`}
          className="bg-primary text-primary-foreground mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium transition hover:opacity-90"
        >
          {FILTER_BAR_ORGANIZE_LINK_LABEL} <ArrowRight className="size-4" />
        </Link>
      </aside>
    </ContentColumn>
  );
}
