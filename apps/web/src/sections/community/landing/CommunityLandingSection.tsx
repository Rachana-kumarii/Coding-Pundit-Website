import type { CommunityTile } from '@/features/community';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CircleHelp,
  FolderKanban,
  GitBranch,
  Megaphone,
  MessageCircle,
  Users,
  UserRound,
} from 'lucide-react';

import { buttonVariants } from '@pundit/ui';

import { ContentColumn, PageHeader } from '@/components';
import { siteConfig } from '@/config/site.config';
import { getCommunityTiles } from '@/features/community';

const tileIcons: Record<CommunityTile['icon'], LucideIcon> = {
  message: MessageCircle,
  help: CircleHelp,
  announcement: Megaphone,
  team: Users,
  project: FolderKanban,
  member: UserRound,
  event: CalendarDays,
};

export async function CommunityLandingSection() {
  const communityTiles = await getCommunityTiles();

  return (
    <>
      <PageHeader
        eyebrow="Coding Pundit Community"
        title="Learn together. Build together."
        description="A place for curious minds, passionate developers and creative builders. Ask questions, share knowledge and grow with the Coding Pundit community."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/community/discussions" className={buttonVariants({ size: 'lg' })}>
            Explore discussions
            <ArrowRight className="ml-2 size-4" />
          </Link>

          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
          >
            <GitBranch className="mr-2 size-4" />
            GitHub
            <ArrowUpRight className="ml-2 size-4" />
          </a>
        </div>
      </PageHeader>

      <ContentColumn className="py-16 sm:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="text-primary mb-3 text-sm font-semibold uppercase tracking-wider">
            Explore the community
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Find your place here.</h2>
          <p className="text-muted-foreground mt-4 leading-7">
            Whether you want to ask a question, find collaborators or join an event, there is
            something for everyone.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {communityTiles.map((tile) => {
            const Icon = tileIcons[tile.icon];

            const content = (
              <>
                <div className="mb-5 flex items-center justify-between">
                  <div className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-xl">
                    <Icon className="size-6" />
                  </div>

                  {tile.available ? (
                    <ArrowUpRight className="text-muted-foreground group-hover:text-primary size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  ) : (
                    <span className="bg-muted text-muted-foreground rounded-full px-3 py-1 text-xs font-medium">
                      Coming soon
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-semibold">{tile.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-6">{tile.description}</p>
              </>
            );

            return tile.available && tile.href ? (
              <Link
                key={tile.title}
                href={tile.href}
                className="border-border bg-card hover:border-primary/40 group rounded-2xl border p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                {content}
              </Link>
            ) : (
              <div
                key={tile.title}
                className="border-border bg-card rounded-2xl border p-6 opacity-80"
              >
                {content}
              </div>
            );
          })}
        </div>
      </ContentColumn>
    </>
  );
}
