import { getPastContests, getUpcomingContests } from '@/features/contests';

import { ContestsListSectionView } from './ContestsListSection.view';

export function ContestsListSection() {
  const upcomingContests = getUpcomingContests();
  const pastContests = getPastContests();

  return (
    <ContestsListSectionView upcomingContests={upcomingContests} pastContests={pastContests} />
  );
}
