'use client';

import { MessagesSquare, Search } from 'lucide-react';
import { useState } from 'react';

import { buttonVariants, cn, EmptyState, Input } from '@pundit/ui';

import { DiscussionCard } from '@/features/community';

import {
  DISCUSSIONS_ALL_CATEGORIES,
  DISCUSSIONS_CATEGORY_ICONS,
  DISCUSSIONS_EMPTY_MESSAGE,
  DISCUSSIONS_EMPTY_TITLE,
  DISCUSSIONS_FEED_LABEL,
  DISCUSSIONS_FEED_TABS,
  DISCUSSIONS_SEARCH_PLACEHOLDER,
  DISCUSSIONS_TOPICS_LABEL,
} from './DiscussionsSection.constants';
import type { DiscussionsViewProps } from './DiscussionsSection.interface';
import type { DiscussionFeedTab } from './DiscussionsSection.types';
import { sortDiscussionFeed } from './sort-discussion-feed';

export function DiscussionsView({ categories, discussions }: DiscussionsViewProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [activeFeedTab, setActiveFeedTab] = useState<DiscussionFeedTab>('trending');

  const normalizedQuery = query.trim().toLowerCase();
  const filteredDiscussions = discussions.filter(
    (discussion) =>
      (!activeCategoryId || discussion.categoryId === activeCategoryId) &&
      `${discussion.title} ${discussion.excerpt} ${discussion.author} ${discussion.tags.join(' ')}`
        .toLowerCase()
        .includes(normalizedQuery),
  );
  const visibleDiscussions = sortDiscussionFeed(filteredDiscussions, activeFeedTab);

  const chips = [
    { id: null, name: DISCUSSIONS_ALL_CATEGORIES, count: discussions.length },
    ...categories,
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div
          role="group"
          aria-label={DISCUSSIONS_FEED_LABEL}
          className="border-border flex gap-1 overflow-x-auto border-b"
        >
          {DISCUSSIONS_FEED_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              aria-pressed={activeFeedTab === tab.value}
              onClick={() => setActiveFeedTab(tab.value)}
              className={cn(
                '-mb-px shrink-0 cursor-pointer border-b-2 px-4 py-3 text-sm font-medium transition-colors',
                activeFeedTab === tab.value
                  ? 'border-primary text-primary'
                  : 'text-muted-foreground hover:text-foreground border-transparent',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div role="group" aria-label={DISCUSSIONS_TOPICS_LABEL} className="flex flex-wrap gap-2">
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
        <div className="relative">
          <Search className="text-muted-foreground pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2" />
          <Input
            id="discussion-search"
            name="q"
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
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {visibleDiscussions.map((discussion) => {
            const Icon = DISCUSSIONS_CATEGORY_ICONS[discussion.categoryId] ?? MessagesSquare;

            return (
              <DiscussionCard
                key={discussion.id}
                id={discussion.id}
                title={discussion.title}
                excerpt={discussion.excerpt}
                categoryName={discussion.categoryName}
                tags={discussion.tags}
                author={discussion.author}
                votes={discussion.votes}
                comments={discussion.comments}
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
