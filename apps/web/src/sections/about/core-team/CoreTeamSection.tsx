import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { ContentColumn, SectionHeader } from '@/components';
import { CoreTeamMemberCard, getCoreTeamMembers } from '@/features/core-team';

import {
  CORE_TEAM_DESCRIPTION,
  CORE_TEAM_EYEBROW,
  CORE_TEAM_LINK_TEXT,
  CORE_TEAM_PREVIEW_LIMIT,
  CORE_TEAM_TITLE,
} from './CoreTeamSection.constants';

export async function CoreTeamSection() {
  const members = await getCoreTeamMembers();

  return (
    <section id="core-team" className="border-border bg-muted/60 border-y py-24 sm:py-28">
      <ContentColumn>
        <SectionHeader
          eyebrow={CORE_TEAM_EYEBROW}
          title={CORE_TEAM_TITLE}
          description={CORE_TEAM_DESCRIPTION}
        />
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {members.slice(0, CORE_TEAM_PREVIEW_LIMIT).map((member) => (
            <div key={member.slug} className="reveal">
              <CoreTeamMemberCard member={member} />
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-end">
          <Link
            href="/core-team"
            className="text-muted-foreground hover:text-primary inline-flex items-center gap-2 text-sm transition-colors"
          >
            {CORE_TEAM_LINK_TEXT}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </ContentColumn>
    </section>
  );
}
