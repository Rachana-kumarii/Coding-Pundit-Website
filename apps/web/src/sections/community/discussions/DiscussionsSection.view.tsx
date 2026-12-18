'use client';

import { MessagesSquare, Search } from 'lucide-react';
import { useState } from 'react';

import { buttonVariants, EmptyState, Input } from '@pundit/ui';

import { DiscussionCard } from '@/features/community';

import {
  DISCUSSIONS_ALL_CATEGORIES,
  DISCUSSIONS_CATEGORY_ICONS,
  DISCUSSIONS_EMPTY_MESSAGE,
  DISCUSSIONS_EMPTY_TITLE,
  DISCUSSIONS_SEARCH_PLACEHOLDER,
} from './DiscussionsSection.constants';
import type { DiscussionsViewProps } from './DiscussionsSection.interface';

export function DiscussionsView({ categories, discussions }: DiscussionsViewProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();
  const visibleDiscussions = discussions.filter(
    (discussion) =>
      (!activeCategoryId || discussion.categoryId === activeCategoryId) &&
      `${discussion.title} ${discussion.excerpt} ${discussion.tag}`
        .toLowerCase()
        .includes(normalizedQuery),
  );

  const chips = [
    { id: null, name: DISCUSSIONS_ALL_CATEGORIES, count: discussions.length },
    ...categories,
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Discussion topics" className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <button
              key={chip.name}
              type="button"
              onClick={() => setActiveCategoryId(chip.id)}
              aria-pressed={activeCategoryId === chip.id}
              className={buttonVariants({
                variant: activeCategoryId === chip.id ? 'primary' : 'outline',
                size: 'sm',
              })}
            >
              {chip.name}
              <span className="tabular-nums opacity-70">{chip.count}</span>
            </button>
          ))}
        </div>
        <div className="relative lg:w-64 lg:shrink-0">
          <Search className="text-muted-foreground pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2" />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={DISCUSSIONS_SEARCH_PLACEHOLDER}
            aria-label={DISCUSSIONS_SEARCH_PLACEHOLDER}
            className="pl-11"
          />
        </div>
      </div>

      {visibleDiscussions.length === 0 ? (
        <EmptyState
          icon={<MessagesSquare />}
          title={DISCUSSIONS_EMPTY_TITLE}
          description={DISCUSSIONS_EMPTY_MESSAGE}
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleDiscussions.map((discussion) => {
            const Icon = DISCUSSIONS_CATEGORY_ICONS[discussion.categoryId] ?? MessagesSquare;

            return (
              <DiscussionCard
                key={discussion.id}
                title={discussion.title}
                excerpt={discussion.excerpt}
                categoryName={discussion.categoryName}
                tag={discussion.tag}
                icon={<Icon />}
                link={discussion.link}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
