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
    <div className="min-h-screen bg-[#F7F8F5] text-[#243B32]">
      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-[#64756D]">
            Coding Pundit Community
          </p>

          <h1 className="text-3xl font-bold text-[#123D2D] sm:text-4xl">Coding Contests</h1>

          <p className="mt-3 max-w-2xl leading-relaxed text-[#64756D]">
            Discover coding challenges, test your problem-solving skills, and compete with fellow
            programmers.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3 border-b border-[#DCE5DD]">
          <button
            type="button"
            aria-pressed={activeTab === 'upcoming'}
            onClick={() => setActiveTab('upcoming')}
            className={`border-b-[3px] px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === 'upcoming'
                ? 'border-[#F2B632] text-[#123D2D]'
                : 'border-transparent text-[#64756D] hover:text-[#123D2D]'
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
                ? 'border-[#F2B632] text-[#123D2D]'
                : 'border-transparent text-[#64756D] hover:text-[#123D2D]'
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
          <div className="rounded-2xl border border-[#DCE5DD] bg-white px-5 py-12 text-center shadow-sm">
            <h2 className="text-lg font-bold text-[#123D2D]">No contests found</h2>

            <p className="mt-2 text-sm text-[#64756D]">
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
