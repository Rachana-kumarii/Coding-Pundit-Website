import { ArrowRight, Award, GraduationCap, Users } from 'lucide-react';
import Link from 'next/link';

import { getCoreTeamMembers } from '@/features/core-team';

import { HighlightCard } from './HighlightCard';
import {
  CONTRIBUTOR_HIGHLIGHT,
  CORE_LEADS_HIGHLIGHT,
  HIGHLIGHTS_LEAD_DESIGNATION,
  HIGHLIGHTS_TEAM_CTA,
  HIGHLIGHTS_TITLE,
  PEER_MENTORS_HIGHLIGHT,
} from './HighlightsSection.constants';

export async function HighlightsSection() {
  const members = await getCoreTeamMembers();
  const leads = members.filter((member) => member.designation === HIGHLIGHTS_LEAD_DESIGNATION);

  return (
    <aside aria-labelledby="community-highlights" className="space-y-4">
      <h2 id="community-highlights" className="text-lg font-semibold tracking-tight">
        {HIGHLIGHTS_TITLE}
      </h2>
      <HighlightCard icon={Users} {...CORE_LEADS_HIGHLIGHT}>
        <ul className="mt-2">
          {leads.map((lead) => (
            <li key={lead.slug}>
              <Link
                href={`/core-team/${lead.slug}`}
                className="hover:text-primary block py-1.5 text-sm font-medium"
              >
                {lead.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/core-team"
          className="text-primary mt-2 inline-flex items-center gap-2 text-sm font-medium hover:underline"
        >
          {HIGHLIGHTS_TEAM_CTA}
          <ArrowRight className="size-4" />
        </Link>
      </HighlightCard>
      <HighlightCard icon={Award} {...CONTRIBUTOR_HIGHLIGHT} />
      <HighlightCard icon={GraduationCap} {...PEER_MENTORS_HIGHLIGHT} />
    </aside>
  );
}
