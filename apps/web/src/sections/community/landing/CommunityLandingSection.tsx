import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { Badge, buttonVariants } from '@pundit/ui';

import { ContentColumn, PageHeader } from '@/components';
import { siteConfig } from '@/config';
import { getCommunityTiles } from '@/features/community';

import {
  COMMUNITY_LANDING_DESCRIPTION,
  COMMUNITY_LANDING_DISCUSSIONS_CTA,
  COMMUNITY_LANDING_EYEBROW,
  COMMUNITY_LANDING_GITHUB_CTA,
  COMMUNITY_LANDING_TITLE,
  COMMUNITY_TILE_COMING_SOON,
  COMMUNITY_TILE_ICONS,
  COMMUNITY_TILES_DESCRIPTION,
  COMMUNITY_TILES_EYEBROW,
  COMMUNITY_TILES_TITLE,
} from './CommunityLandingSection.constants';

export async function CommunityLandingSection() {
  const communityTiles = await getCommunityTiles();

  return (
    <>
      <PageHeader
        eyebrow={COMMUNITY_LANDING_EYEBROW}
        title={COMMUNITY_LANDING_TITLE}
        description={COMMUNITY_LANDING_DESCRIPTION}
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/community/discussions" className={buttonVariants({ size: 'lg' })}>
            {COMMUNITY_LANDING_DISCUSSIONS_CTA}
            <ArrowRight />
          </Link>

          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
          >
            {COMMUNITY_LANDING_GITHUB_CTA}
            <ArrowUpRight />
          </a>
          <a
            href={siteConfig.social.discord}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
          >
            Discord
            <ArrowUpRight />
          </a>

          <a
            href={siteConfig.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
          >
            WhatsApp
            <ArrowUpRight />
          </a>
        </div>
      </PageHeader>

      <ContentColumn className="py-16 sm:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="text-primary mb-3 text-sm font-semibold uppercase tracking-wider">
            {COMMUNITY_TILES_EYEBROW}
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{COMMUNITY_TILES_TITLE}</h2>
          <p className="text-muted-foreground mt-4 leading-7">{COMMUNITY_TILES_DESCRIPTION}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {communityTiles.map((tile) => {
            const Icon = COMMUNITY_TILE_ICONS[tile.icon];

            const content = (
              <>
                <div className="mb-5 flex items-center justify-between">
                  <div className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-xl">
                    <Icon className="size-6" />
                  </div>

                  {tile.href ? (
                    <ArrowUpRight className="text-muted-foreground group-hover:text-primary size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  ) : (
                    <Badge>{COMMUNITY_TILE_COMING_SOON}</Badge>
                  )}
                </div>

                <h3 className="text-lg font-semibold">{tile.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-6">{tile.description}</p>
              </>
            );

            return tile.href ? (
              <Link
                key={tile.title}
                href={tile.href}
                className="border-border bg-card hover:border-primary/40 group rounded-2xl border p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                {content}
              </Link>
            ) : (
              <div key={tile.title} className="border-border bg-card rounded-2xl border p-6">
                {content}
              </div>
            );
          })}
        </div>
      </ContentColumn>
    </>
  );
}
