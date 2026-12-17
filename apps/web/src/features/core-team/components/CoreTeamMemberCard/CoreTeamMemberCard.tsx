import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { Badge, Card } from '@pundit/ui';

import { MemberAvatar } from '../MemberAvatar';
import type { CoreTeamMemberCardProps } from './CoreTeamMemberCard.interface';

export function CoreTeamMemberCard({ member }: CoreTeamMemberCardProps) {
  return (
    <Link href={`/core-team/${member.slug}`} className="group block h-full">
      <Card className="group-hover:border-primary/30 group-hover:shadow-primary/10 h-full items-center p-6 text-center transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-2xl">
        <MemberAvatar
          member={member}
          className="size-20 text-xl transition-transform duration-500 group-hover:scale-105"
        />
        <h3 className="text-foreground mt-5 font-semibold tracking-tight">{member.name}</h3>
        <Badge variant={member.designation === 'Lead' ? 'primary' : 'secondary'} className="mt-3">
          {member.designation}
        </Badge>
        <span className="text-muted-foreground group-hover:text-primary mt-5 inline-flex items-center gap-1 text-sm transition-colors">
          View profile
          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Card>
    </Link>
  );
}
