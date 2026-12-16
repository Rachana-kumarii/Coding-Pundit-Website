'use client';

import { ArrowUpDown, Search } from 'lucide-react';
import { useMemo, useState } from 'react';

import { cn } from '@pundit/ui';

import { LeaderboardPodium } from './LeaderboardPodium';
import {
  LEADERBOARD_FIELD_CLASSES,
  LEADERBOARD_PODIUM_LIMIT,
  LEADERBOARD_SEARCH_PLACEHOLDER,
  LEADERBOARD_SORT_OPTIONS,
  LEADERBOARD_TABLE_HEADING,
} from './LeaderboardSection.constants';
import type { LeaderboardSectionViewProps } from './LeaderboardSection.interface';
import type { LeaderboardSortOrder } from './LeaderboardSection.types';
import { LeaderboardTable } from './LeaderboardTable';

function toSortOrder(value: string): LeaderboardSortOrder {
  return value === 'asc' ? 'asc' : 'desc';
}

export function LeaderboardSectionView({ entries }: LeaderboardSectionViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<LeaderboardSortOrder>('desc');

  const topEntries = useMemo(() => entries.slice(0, LEADERBOARD_PODIUM_LIMIT), [entries]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleEntries = useMemo(() => {
    const filtered = normalizedQuery
      ? entries.filter(
          (entry) =>
            entry.participantName.toLowerCase().includes(normalizedQuery) ||
            entry.rollNumber.toLowerCase().includes(normalizedQuery),
        )
      : entries;

    return [...filtered].sort((first, second) =>
      sortOrder === 'asc' ? first.score - second.score : second.score - first.score,
    );
  }, [entries, normalizedQuery, sortOrder]);

  return (
    <>
      <LeaderboardPodium entries={topEntries} />

      <section
        aria-labelledby="leaderboard-table-heading"
        className="motion-safe:animate-fade-up mt-10 [animation-delay:120ms]"
      >
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="leaderboard-table-heading"
            className="text-muted-foreground font-mono text-xs font-medium uppercase tracking-[0.18em]"
          >
            {LEADERBOARD_TABLE_HEADING}
          </h2>
        </div>

        <div className="border-border bg-card mb-5 flex flex-col gap-3 rounded-2xl border p-3 shadow-sm sm:flex-row sm:items-center sm:p-4">
          <div className="relative w-full sm:flex-1">
            <Search
              aria-hidden="true"
              className="text-muted-foreground pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={LEADERBOARD_SEARCH_PLACEHOLDER}
              aria-label={LEADERBOARD_SEARCH_PLACEHOLDER}
              className={cn(
                LEADERBOARD_FIELD_CLASSES,
                'placeholder:text-muted-foreground pl-10 pr-4',
              )}
            />
          </div>

          <div className="relative w-full sm:w-56">
            <ArrowUpDown
              aria-hidden="true"
              className="text-muted-foreground pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2"
            />
            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(toSortOrder(event.target.value))}
              aria-label="Sort leaderboard by score"
              className={cn(LEADERBOARD_FIELD_CLASSES, 'cursor-pointer pl-10 pr-4')}
            >
              {LEADERBOARD_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <LeaderboardTable entries={visibleEntries} hasSearchQuery={normalizedQuery.length > 0} />
      </section>
    </>
  );
}
