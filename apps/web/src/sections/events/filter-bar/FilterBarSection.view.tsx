'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarSearch } from 'lucide-react';
import { type FormEvent, useState } from 'react';

import { cn, EmptyState } from '@pundit/ui';

import { ContentColumn } from '@/components';
import { siteConfig } from '@/config';
import { EVENT_CATEGORIES, EventCard } from '@/features/events';

import {
  FILTER_BAR_ALL_CATEGORIES,
  FILTER_BAR_FIELD_CLASSES,
  FILTER_BAR_GALLERY_DESCRIPTION,
  FILTER_BAR_GALLERY_HEADING,
  FILTER_BAR_GALLERY_LINK_LABEL,
  FILTER_BAR_ORGANIZE_DESCRIPTION,
  FILTER_BAR_ORGANIZE_HEADING,
  FILTER_BAR_ORGANIZE_LINK_LABEL,
  FILTER_BAR_PAST_EVENTS_DESCRIPTION,
  FILTER_BAR_PAST_EVENTS_HEADING,
  FILTER_BAR_SECTION_EMPTY_MESSAGE,
  FILTER_BAR_SECTION_EMPTY_TITLE,
  FILTER_BAR_SECTION_SEARCH_BUTTON,
  FILTER_BAR_SECTION_SEARCH_PLACEHOLDER,
  FILTER_BAR_STATUS_OPTIONS,
} from './FilterBarSection.constants';
import type { FilterBarEventItem, FilterBarViewProps } from './FilterBarSection.interface';
import type { FilterBarStatus } from './FilterBarSection.types';
import { toFilterBarStatus } from './to-filter-bar-status';

export function FilterBarView({ items, photos }: FilterBarViewProps) {
  const [draftQuery, setDraftQuery] = useState('');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<FilterBarStatus>('all');
  const [category, setCategory] = useState<string>(FILTER_BAR_ALL_CATEGORIES.value);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(draftQuery.trim().toLowerCase());
  }

  const matchesSearchAndCategory = ({ event }: FilterBarEventItem) =>
    (category === FILTER_BAR_ALL_CATEGORIES.value || event.category === category) &&
    `${event.title} ${event.summary} ${event.location}`.toLowerCase().includes(query);

  const upcomingItems = items.filter(
    ({ event, isUpcoming }) =>
      isUpcoming &&
      (status === 'all' || status === 'upcoming') &&
      matchesSearchAndCategory({ event, isUpcoming }),
  );
  const pastItems = items.filter(
    ({ event, isUpcoming }) =>
      !isUpcoming &&
      (status === 'all' || status === 'past') &&
      matchesSearchAndCategory({ event, isUpcoming }),
  );

  return (
    <ContentColumn className="space-y-16 py-12 sm:py-16">
      <div className="border-border bg-background/90 rounded-2xl border p-4 shadow-sm backdrop-blur-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <form role="search" onSubmit={handleSearch} className="relative w-full lg:flex-1">
            <input
              type="search"
              value={draftQuery}
              onChange={(event) => setDraftQuery(event.target.value)}
              placeholder={FILTER_BAR_SECTION_SEARCH_PLACEHOLDER}
              aria-label={FILTER_BAR_SECTION_SEARCH_PLACEHOLDER}
              className={cn(FILTER_BAR_FIELD_CLASSES, 'placeholder:text-muted-foreground pr-24')}
            />
            <button
              type="submit"
              className="bg-primary text-primary-foreground absolute right-1 top-1 h-9 rounded-lg px-4 text-sm font-medium transition hover:opacity-90"
            >
              {FILTER_BAR_SECTION_SEARCH_BUTTON}
            </button>
          </form>

          <select
            value={status}
            onChange={(event) => setStatus(toFilterBarStatus(event.target.value))}
            aria-label="Event status"
            className={cn(FILTER_BAR_FIELD_CLASSES, 'cursor-pointer lg:w-40')}
          >
            {FILTER_BAR_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Event category"
            className={cn(FILTER_BAR_FIELD_CLASSES, 'cursor-pointer lg:w-52')}
          >
            {[FILTER_BAR_ALL_CATEGORIES, ...EVENT_CATEGORIES].map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-10">
        {upcomingItems.length === 0 && pastItems.length === 0 ? (
          <EmptyState
            icon={<CalendarSearch />}
            title={FILTER_BAR_SECTION_EMPTY_TITLE}
            description={FILTER_BAR_SECTION_EMPTY_MESSAGE}
          />
        ) : upcomingItems.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingItems.map(({ event, isUpcoming }) => (
              <EventCard key={event.id} event={event} isUpcoming={isUpcoming} />
            ))}
          </div>
        ) : null}
      </div>

      {items.some(({ isUpcoming }) => !isUpcoming) && (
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
        <section aria-labelledby="events-gallery-heading">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="events-gallery-heading"
                className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {FILTER_BAR_GALLERY_HEADING}
              </h2>
              <p className="text-muted-foreground mt-2 text-sm">{FILTER_BAR_GALLERY_DESCRIPTION}</p>
            </div>
            <Link
              href="/#events-gallery"
              className="text-primary inline-flex items-center gap-2 text-sm font-medium hover:underline"
            >
              {FILTER_BAR_GALLERY_LINK_LABEL} <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
            {photos.map((photo) => (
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
              </figure>
            ))}
          </div>
        </section>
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
