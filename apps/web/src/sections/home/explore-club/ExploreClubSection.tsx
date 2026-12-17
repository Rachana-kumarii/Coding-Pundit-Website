import { cn } from '@pundit/ui';

import { ContentColumn, Reveal, SectionHeader, SpotlightCard } from '@/components';
import { getCoreTeamMembers } from '@/features/core-team';

import {
  EXPLORE_CLUB_AVATAR_LIMIT,
  EXPLORE_CLUB_DESCRIPTION,
  EXPLORE_CLUB_EYEBROW,
  EXPLORE_CLUB_ITEMS,
  EXPLORE_CLUB_TILE_CLASSES,
  EXPLORE_CLUB_TITLE,
} from './ExploreClubSection.constants';
import { ExploreTileVisual } from './ExploreTileVisual';

export async function ExploreClubSection() {
  const members = await getCoreTeamMembers();
  const memberInitials = members
    .slice(0, EXPLORE_CLUB_AVATAR_LIMIT)
    .map((member) => member.initials);

  return (
    <section id="explore-club" className="py-24 sm:py-32">
      <ContentColumn>
        <SectionHeader
          eyebrow={EXPLORE_CLUB_EYEBROW}
          title={EXPLORE_CLUB_TITLE}
          description={EXPLORE_CLUB_DESCRIPTION}
        />
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {EXPLORE_CLUB_ITEMS.map(({ title, description, icon: Icon, size, visual }, index) => (
            <SpotlightCard key={title} className={EXPLORE_CLUB_TILE_CLASSES[size]}>
              <div
                className={cn(
                  'group/tile flex h-full flex-col gap-8 p-7',
                  size === 'wide' && 'sm:p-9 lg:flex-row lg:items-end lg:justify-between',
                )}
              >
                <div className={cn('flex flex-col', size === 'wide' && 'lg:max-w-[45%]')}>
                  <div className="flex items-center gap-3">
                    <div className="bg-secondary text-primary group-hover/tile:bg-primary group-hover/tile:text-primary-foreground flex size-11 items-center justify-center rounded-2xl transition-colors duration-500">
                      <Icon className="size-5" />
                    </div>
                    <span className="text-muted-foreground/70 font-mono text-xs tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3
                    className={cn(
                      'text-foreground mt-6 font-semibold tracking-tight',
                      size === 'wide' ? 'text-3xl' : 'text-xl',
                    )}
                  >
                    {title}
                  </h3>
                  <p className="text-muted-foreground mt-2 text-sm leading-6">{description}</p>
                </div>
                <div
                  className={cn(
                    'flex items-end',
                    size === 'wide' ? 'lg:flex-1 lg:justify-end' : 'mt-auto',
                  )}
                >
                  <ExploreTileVisual
                    kind={visual}
                    memberInitials={memberInitials}
                    memberCount={members.length}
                  />
                </div>
              </div>
            </SpotlightCard>
          ))}
        </Reveal>
      </ContentColumn>
    </section>
  );
}
