import { ArrowUpRight, CodeXml, Link2, Mail } from 'lucide-react';
import Link from 'next/link';

import { Badge, Card } from '@pundit/ui';

import { MemberAvatar } from '../MemberAvatar';
import type { CoreTeamMemberCardProps } from './CoreTeamMemberCard.interface';

export function CoreTeamMemberCard({ member }: CoreTeamMemberCardProps) {
  const links = [
    { label: 'LinkedIn', href: member.linkedin, icon: Link2 },
    { label: 'GitHub', href: member.github, icon: CodeXml },
    { label: 'Email', href: member.email ? `mailto:${member.email}` : null, icon: Mail },
  ];

  return (
    <Card className="group-hover:border-primary/30 group-hover:shadow-primary/10 group h-full items-center p-6 text-center transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-2xl">
      <Link
        href={`/core-team/${member.slug}`}
        className="group/profile flex w-full flex-col items-center"
      >
        <MemberAvatar
          member={member}
          className="size-20 text-xl transition-transform duration-500 group-hover:scale-105"
        />
        <h3 className="text-foreground mt-5 font-semibold tracking-tight">{member.name}</h3>
        <Badge variant={member.designation === 'Lead' ? 'primary' : 'secondary'} className="mt-3">
          {member.designation}
        </Badge>
        <span className="text-muted-foreground group-hover/profile:text-primary mt-5 inline-flex items-center gap-1 text-sm transition-colors">
          View profile
          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover/profile:-translate-y-0.5 group-hover/profile:translate-x-0.5" />
        </span>
      </Link>
      {links.some(({ href }) => href) && (
        <div className="border-border mt-4 flex items-center justify-center gap-3 border-t pt-4">
          {links.map(
            ({ label, href, icon: Icon }) =>
              href && (
                <a
                  key={label}
                  href={href}
                  aria-label={`${member.name} on ${label}`}
                  title={label}
                  target={label === 'Email' ? undefined : '_blank'}
                  rel={label === 'Email' ? undefined : 'noopener noreferrer'}
                  className="text-muted-foreground hover:text-primary rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ),
          )}
        </div>
      )}
    </Card>
  );
}
