import { getCoreTeamMembers } from '@/features/core-team';

import { HighlightsSectionView } from './HighlightsSection.view';

export async function HighlightsSection() {
  const members = await getCoreTeamMembers();

  const leads = members.filter((member) => member.designation === 'Lead');

  return <HighlightsSectionView leads={leads} />;
}
