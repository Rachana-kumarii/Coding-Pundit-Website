import { ContentColumn, PageHeader } from '@/components';
import { CoreTeamMemberCard, getCoreTeamMembers } from '@/features/core-team';

import {
  CORE_TEAM_MEMBERS_DESCRIPTION,
  CORE_TEAM_MEMBERS_EYEBROW,
  CORE_TEAM_MEMBERS_TITLE,
} from './CoreTeamMembersSection.constants';

export async function CoreTeamMembersSection() {
  const members = await getCoreTeamMembers();

  return (
    <>
      <PageHeader
        eyebrow={CORE_TEAM_MEMBERS_EYEBROW}
        title={CORE_TEAM_MEMBERS_TITLE}
        description={CORE_TEAM_MEMBERS_DESCRIPTION}
      />
      <ContentColumn className="py-16">
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {members.map((member) => (
            <div key={member.slug} className="reveal">
              <CoreTeamMemberCard member={member} />
            </div>
          ))}
        </div>
      </ContentColumn>
    </>
  );
}
