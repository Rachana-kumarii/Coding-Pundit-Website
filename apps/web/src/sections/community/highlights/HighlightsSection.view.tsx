import Link from 'next/link';
import { Award, GraduationCap, Users } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@pundit/ui';

import type { CoreTeamMember } from '@/features/core-team';

import {
  COMMUNITY_HIGHLIGHTS_TITLE,
  CONTRIBUTOR_HIGHLIGHT,
  CORE_LEADS_HIGHLIGHT,
  PEER_MENTORS_HIGHLIGHT,
} from './HighlightsSection.constants';

interface HighlightsSectionViewProps {
  leads: CoreTeamMember[];
}

export function HighlightsSectionView({ leads }: HighlightsSectionViewProps) {
  return (
    <aside aria-label={COMMUNITY_HIGHLIGHTS_TITLE} className="w-full space-y-5">
      <h2 className="text-xl font-semibold tracking-tight">{COMMUNITY_HIGHLIGHTS_TITLE}</h2>

      <Card>
        <CardHeader className="flex-row items-center gap-3 space-y-0 p-5">
          <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
            <Award className="size-5" aria-hidden="true" />
          </div>

          <CardTitle className="text-base">{CONTRIBUTOR_HIGHLIGHT.title}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-2 px-5 pb-5">
          <CardDescription>{CONTRIBUTOR_HIGHLIGHT.description}</CardDescription>

          <p className="text-muted-foreground text-sm leading-6">
            No featured contributor has been announced yet.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center gap-3 space-y-0 p-5">
          <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
            <Users className="size-5" aria-hidden="true" />
          </div>

          <CardTitle className="text-base">{CORE_LEADS_HIGHLIGHT.title}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3 px-5 pb-5">
          <CardDescription>{CORE_LEADS_HIGHLIGHT.description}</CardDescription>

          {leads.length > 0 ? (
            <ul className="space-y-3">
              {leads.map((lead) => (
                <li key={lead.slug}>
                  <Link
                    href={`/core-team/${lead.slug}`}
                    className="hover:text-primary flex items-center justify-between gap-3 text-sm font-medium"
                  >
                    <span>{lead.name}</span>
                    <span className="text-muted-foreground text-xs">{lead.designation}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-sm leading-6">
              {CORE_LEADS_HIGHLIGHT.emptyMessage}
            </p>
          )}

          <Link
            href="/core-team"
            className="text-primary inline-block text-sm font-medium hover:underline"
          >
            Meet the team
          </Link>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center gap-3 space-y-0 p-5">
          <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
            <GraduationCap className="size-5" aria-hidden="true" />
          </div>

          <CardTitle className="text-base">{PEER_MENTORS_HIGHLIGHT.title}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-2 px-5 pb-5">
          <CardDescription>{PEER_MENTORS_HIGHLIGHT.description}</CardDescription>

          <p className="text-muted-foreground text-sm leading-6">
            Peer mentor details will be shared here once available.
          </p>
        </CardContent>
      </Card>
    </aside>
  );
}
