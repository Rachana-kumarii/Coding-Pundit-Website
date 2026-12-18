import { ContentColumn, PageHeader } from '@/components';
import { getPastContests, getUpcomingContests, NextContestCard } from '@/features/contests';

import {
  CONTESTS_LIST_DESCRIPTION,
  CONTESTS_LIST_EYEBROW,
  CONTESTS_LIST_TITLE,
} from './ContestsListSection.constants';
import { ContestsListView } from './ContestsListSection.view';

export function ContestsListSection() {
  const [nextContest, ...upcomingContests] = getUpcomingContests();
  const pastContests = getPastContests();

  return (
    <>
      <PageHeader
        size="compact"
        eyebrow={CONTESTS_LIST_EYEBROW}
        title={CONTESTS_LIST_TITLE}
        description={CONTESTS_LIST_DESCRIPTION}
      />
      <ContentColumn className="space-y-10 py-10 sm:py-12">
        {nextContest && <NextContestCard contest={nextContest} />}
        <ContestsListView upcomingContests={upcomingContests} pastContests={pastContests} />
      </ContentColumn>
    </>
  );
}
