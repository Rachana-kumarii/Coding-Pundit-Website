'use client';

import { useState } from 'react';

import { ContestCard } from '@/features/contests';
import type { Contest } from '@/features/contests';

type ContestTab = 'upcoming' | 'past';

interface ContestsListSectionViewProps {
  upcomingContests: Contest[];
  pastContests: Contest[];
}

export function ContestsListSectionView({
  upcomingContests,
  pastContests,
}: ContestsListSectionViewProps) {
  const [activeTab, setActiveTab] = useState<ContestTab>('upcoming');

  const visibleContests = activeTab === 'upcoming' ? upcomingContests : pastContests;

  return (
    <div className="bg-background text-foreground min-h-screen">
      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-muted-foreground mb-3 text-sm font-bold uppercase tracking-wider">
            Coding Pundit Community
          </p>

          <h1 className="text-foreground text-3xl font-bold sm:text-4xl">Coding Contests</h1>

          <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed">
            Discover coding challenges, test your problem-solving skills, and compete with fellow
            programmers.
          </p>
        </div>

        <div className="border-border mb-8 flex flex-wrap gap-3 border-b">
          <button
            type="button"
            aria-pressed={activeTab === 'upcoming'}
            onClick={() => setActiveTab('upcoming')}
            className={`border-b-[3px] px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === 'upcoming'
                ? 'border-gold text-foreground'
                : 'text-muted-foreground hover:text-foreground border-transparent'
            }`}
          >
            Upcoming Contests ({upcomingContests.length})
          </button>

          <button
            type="button"
            aria-pressed={activeTab === 'past'}
            onClick={() => setActiveTab('past')}
            className={`border-b-[3px] px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === 'past'
                ? 'border-gold text-foreground'
                : 'text-muted-foreground hover:text-foreground border-transparent'
            }`}
          >
            Past Contests ({pastContests.length})
          </button>
        </div>

        {visibleContests.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {visibleContests.map((contest) => (
              <ContestCard key={contest.id} contest={contest} />
            ))}
          </div>
        ) : (
          <div className="border-border bg-card rounded-2xl border px-5 py-12 text-center shadow-sm">
            <h2 className="text-foreground text-lg font-bold">No contests found</h2>

            <p className="text-muted-foreground mt-2 text-sm">
              {activeTab === 'upcoming'
                ? 'New coding contests will appear here. Check back soon!'
                : 'There are no past contests to display yet.'}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
