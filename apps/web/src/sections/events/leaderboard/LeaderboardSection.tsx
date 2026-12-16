import { Trophy } from 'lucide-react';

import { EmptyState } from '@pundit/ui';

import { ContentColumn, PageHeader } from '@/components';
import { EventsNav } from '@/features/events';
import { getLeaderboardEntries } from '@/features/leaderboard';

import {
  LEADERBOARD_SECTION_DESCRIPTION,
  LEADERBOARD_SECTION_EMPTY_DESCRIPTION,
  LEADERBOARD_SECTION_EMPTY_TITLE,
  LEADERBOARD_SECTION_EYEBROW,
  LEADERBOARD_SECTION_HEADING,
} from './LeaderboardSection.constants';
import { LeaderboardSectionView } from './LeaderboardSection.view';

export async function LeaderboardSection() {
  const entries = await getLeaderboardEntries();

  return (
    <>
      <PageHeader
        eyebrow={LEADERBOARD_SECTION_EYEBROW}
        title={LEADERBOARD_SECTION_HEADING}
        description={LEADERBOARD_SECTION_DESCRIPTION}
      >
        <EventsNav activeTab="leaderboard" />
      </PageHeader>

      <ContentColumn className="py-12 sm:py-16">
        {entries.length === 0 ? (
          <EmptyState
            icon={<Trophy />}
            title={LEADERBOARD_SECTION_EMPTY_TITLE}
            description={LEADERBOARD_SECTION_EMPTY_DESCRIPTION}
          />
        ) : (
          <LeaderboardSectionView entries={entries} />
        )}
      </ContentColumn>
    </>
  );
}
