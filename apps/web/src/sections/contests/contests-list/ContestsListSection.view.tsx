'use client';

import { Trophy } from 'lucide-react';
import { useState } from 'react';

import { buttonVariants, EmptyState } from '@pundit/ui';

import { ContestCard } from '@/features/contests';

import { CONTESTS_LIST_EMPTY } from './ContestsListSection.constants';
import type { ContestsListViewProps } from './ContestsListSection.interface';

export function ContestsListView({ upcomingContests, pastContests }: ContestsListViewProps) {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>(
    upcomingContests.length === 0 && pastContests.length > 0 ? 'past' : 'upcoming',
  );

  const visibleContests = activeTab === 'upcoming' ? upcomingContests : pastContests;
  const tabs = [
    { id: 'upcoming', label: `Upcoming (${upcomingContests.length})` },
    { id: 'past', label: `Past (${pastContests.length})` },
  ] as const;

  return (
    <section aria-labelledby="more-contests-heading">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2
          id="more-contests-heading"
          className="font-display text-2xl font-semibold tracking-tight"
        >
          More contests
        </h2>
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={buttonVariants({
                variant: activeTab === tab.id ? 'primary' : 'outline',
                size: 'sm',
              })}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {visibleContests.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {visibleContests.map((contest) => (
            <ContestCard key={contest.id} contest={contest} isPast={activeTab === 'past'} />
          ))}
        </div>
      ) : (
        <EmptyState icon={<Trophy />} {...CONTESTS_LIST_EMPTY[activeTab]} />
      )}
    </section>
  );
}
