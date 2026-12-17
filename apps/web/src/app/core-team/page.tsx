import type { Metadata } from 'next';

import { CoreTeamMembersSection } from '@/sections/core-team/members';

export const metadata: Metadata = {
  title: 'Core Team',
  description: 'Meet the students building and growing the Coding Pundit community.',
};

export default function CoreTeamPage() {
  return <CoreTeamMembersSection />;
}
