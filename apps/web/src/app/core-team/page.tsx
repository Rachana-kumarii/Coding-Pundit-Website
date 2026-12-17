import type { Metadata } from 'next';

import { ContentColumn, SectionHeader } from '@/components';
import { CoreTeamMemberCard, getCoreTeamMembers } from '@/features/core-team';

export const metadata: Metadata = {
  title: 'Core Team',
  description: 'Meet the students building and growing the Coding Pundit community.',
};

export default async function CoreTeamPage() {
  const members = await getCoreTeamMembers();

  return (
    <section className="py-24 sm:py-28">
      <ContentColumn>
        <SectionHeader
          eyebrow="Our people"
          title="All core team members"
          description="Meet the students building and growing the Coding Pundit community at NIT Arunachal Pradesh."
        />
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {members.map((member) => (
            <div key={member.slug} className="reveal">
              <CoreTeamMemberCard member={member} />
            </div>
          ))}
        </div>
      </ContentColumn>
    </section>
  );
}
