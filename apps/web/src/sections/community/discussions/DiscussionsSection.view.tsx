'use client';

import { MessagesSquare, Search } from 'lucide-react';
import { useState } from 'react';

import { cn, EmptyState, Input } from '@pundit/ui';

import { DiscussionCard } from '@/features/community';

import {
  DISCUSSIONS_ALL_CATEGORIES,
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

  const chips = [{ id: null, name: DISCUSSIONS_ALL_CATEGORIES }, ...categories];

  return (
    <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
      <aside className="flex flex-col gap-5">
        <div className="relative">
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
        <nav aria-label="Discussion topics" className="flex flex-wrap gap-2 lg:flex-col">
          {chips.map((chip) => (
            <button
              key={chip.name}
              type="button"
              onClick={() => setActiveCategoryId(chip.id)}
              aria-pressed={activeCategoryId === chip.id}
              className={cn(
                'rounded-full px-4 py-2 text-left text-sm transition-colors lg:rounded-xl',
                activeCategoryId === chip.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {chip.name}
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex flex-col gap-4">
        {visibleDiscussions.length === 0 ? (
          <EmptyState
            icon={<MessagesSquare />}
            title={DISCUSSIONS_EMPTY_TITLE}
            description={DISCUSSIONS_EMPTY_MESSAGE}
          />
        ) : (
          visibleDiscussions.map((discussion) => (
            <DiscussionCard
              key={discussion.id}
              title={discussion.title}
              excerpt={discussion.excerpt}
              categoryName={discussion.categoryName}
              tag={discussion.tag}
            />
          ))
        )}
      </div>
    </div>
  );
}
