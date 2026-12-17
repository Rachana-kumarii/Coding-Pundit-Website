import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { Badge, buttonVariants, Card } from '@pundit/ui';

import { ContentColumn } from '@/components';
import { MemberAvatar } from '@/features/core-team';

import {
  PROFILE_ABOUT_HEADING,
  PROFILE_AFFILIATION,
  PROFILE_BACK_LINK,
} from './CoreTeamProfileSection.constants';
import type { CoreTeamProfileSectionProps } from './CoreTeamProfileSection.interface';

export function CoreTeamProfileSection({ member }: CoreTeamProfileSectionProps) {
  const links = [
    { label: 'GitHub', href: member.github },
    { label: 'LinkedIn', href: member.linkedin },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <ContentColumn className="max-w-3xl py-16 sm:py-24">
      <Link
        href="/about#core-team"
        className="text-muted-foreground hover:text-primary group mb-10 inline-flex items-center gap-2 text-sm transition-colors"
      >
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
        {PROFILE_BACK_LINK}
      </Link>

      <Card className="motion-safe:animate-fade-up overflow-hidden">
        <div className="bg-ink relative h-36 overflow-hidden">
          <div className="bg-primary/50 absolute -top-20 left-1/3 size-72 rounded-full blur-3xl" />
          <div className="bg-gold/20 absolute -right-10 top-0 size-48 rounded-full blur-3xl" />
        </div>
        <div className="px-8 pb-10 sm:px-10">
          <MemberAvatar member={member} className="-mt-14 size-28 text-3xl" />
          <Badge variant={member.designation === 'Lead' ? 'primary' : 'secondary'} className="mt-6">
            {member.designation}
          </Badge>
          <h1 className="text-foreground mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            {member.name}
          </h1>
          <p className="text-muted-foreground mt-2 text-sm">{PROFILE_AFFILIATION}</p>

          <div className="border-border mt-8 border-t pt-8">
            <h2 className="text-foreground font-semibold">{PROFILE_ABOUT_HEADING}</h2>
            <p className="text-muted-foreground mt-3 leading-7">{member.bio}</p>
            {member.branch && <p className="text-muted-foreground mt-3 text-sm">{member.branch}</p>}
          </div>

          {links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  {link.label}
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          )}
        </div>
      </Card>
    </ContentColumn>
  );
}
