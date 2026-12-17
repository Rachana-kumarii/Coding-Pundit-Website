import { ArrowUpRight } from 'lucide-react';

import { Card } from '@pundit/ui';

import { ContentColumn, SectionHeader } from '@/components';

import {
  CLUB_ACHIEVEMENTS,
  CLUB_ACHIEVEMENTS_DESCRIPTION,
  CLUB_ACHIEVEMENTS_EYEBROW,
  CLUB_ACHIEVEMENTS_TITLE,
} from './ClubAchievementsSection.constants';

export function ClubAchievementsSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="bg-primary/10 pointer-events-none absolute -right-24 top-10 -z-10 size-80 rounded-full blur-3xl" />

      <ContentColumn>
        <SectionHeader
          eyebrow={CLUB_ACHIEVEMENTS_EYEBROW}
          title={CLUB_ACHIEVEMENTS_TITLE}
          description={CLUB_ACHIEVEMENTS_DESCRIPTION}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLUB_ACHIEVEMENTS.map(({ value, label, description, icon: Icon }) => (
            <Card
              key={label}
              className="reveal group relative overflow-hidden p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="bg-primary/10 absolute -right-8 -top-8 size-28 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-150" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="bg-secondary text-primary flex size-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon className="size-6" />
                  </div>
                  <ArrowUpRight className="text-muted-foreground group-hover:text-primary size-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>

                <p className="text-primary mt-7 text-3xl font-semibold tracking-tight sm:text-4xl">
                  {value}
                </p>
                <h3 className="text-foreground mt-3 font-semibold">{label}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-6">{description}</p>
                <div className="bg-primary/20 mt-6 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-full" />
              </div>
            </Card>
          ))}
        </div>
      </ContentColumn>
    </section>
  );
}
