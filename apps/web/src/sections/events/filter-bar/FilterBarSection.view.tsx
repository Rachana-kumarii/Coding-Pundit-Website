'use client';

import { CalendarSearch } from 'lucide-react';
import { type FormEvent, useState } from 'react';

import { cn, EmptyState } from '@pundit/ui';

import { ContentColumn } from '@/components';
import { EVENT_CATEGORIES, EventCard } from '@/features/events';

import {
  FILTER_BAR_ALL_CATEGORIES,
  FILTER_BAR_FIELD_CLASSES,
  FILTER_BAR_SECTION_EMPTY_MESSAGE,
  FILTER_BAR_SECTION_EMPTY_TITLE,
  FILTER_BAR_SECTION_SEARCH_BUTTON,
  FILTER_BAR_SECTION_SEARCH_PLACEHOLDER,
  FILTER_BAR_STATUS_OPTIONS,
} from './FilterBarSection.constants';
import type { FilterBarViewProps } from './FilterBarSection.interface';
import type { FilterBarStatus } from './FilterBarSection.types';
import { toFilterBarStatus } from './to-filter-bar-status';

export function FilterBarView({ items }: FilterBarViewProps) {
  const [draftQuery, setDraftQuery] = useState('');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<FilterBarStatus>('all');
  const [category, setCategory] = useState<string>(FILTER_BAR_ALL_CATEGORIES.value);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(draftQuery.trim().toLowerCase());
  }

  const visibleItems = items.filter(
    ({ event, isUpcoming }) =>
      (status === 'all' || (status === 'upcoming') === isUpcoming) &&
      (category === FILTER_BAR_ALL_CATEGORIES.value || event.category === category) &&
      `${event.title} ${event.summary} ${event.location}`.toLowerCase().includes(query),
  );

  return (
    <ContentColumn className="py-16">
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
        {visibleItems.length === 0 ? (
          <EmptyState
            icon={<CalendarSearch />}
            title={FILTER_BAR_SECTION_EMPTY_TITLE}
            description={FILTER_BAR_SECTION_EMPTY_MESSAGE}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map(({ event, isUpcoming }) => (
              <EventCard key={event.id} event={event} isUpcoming={isUpcoming} />
            ))}
          </div>
        )}
      </div>
    </ContentColumn>
  );
}
