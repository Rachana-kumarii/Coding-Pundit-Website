import { ContentColumn, SectionHeader } from '@/components';

import {
  CLUB_JOURNEY_DESCRIPTION,
  CLUB_JOURNEY_EYEBROW,
  CLUB_JOURNEY_STAGES,
  CLUB_JOURNEY_TITLE,
} from './ClubJourneySection.constants';

export function ClubJourneySection() {
  return (
    <section className="py-24 sm:py-28">
      <ContentColumn>
        <SectionHeader
          eyebrow={CLUB_JOURNEY_EYEBROW}
          title={CLUB_JOURNEY_TITLE}
          description={CLUB_JOURNEY_DESCRIPTION}
          align="center"
        />
        <div className="relative">
          <div className="via-primary/40 absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent to-transparent lg:block" />
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {CLUB_JOURNEY_STAGES.map(({ year, title, description, icon: Icon }, index) => (
              <li key={title} className="reveal relative">
                <div className="bg-card border-border text-primary ring-background relative flex size-12 items-center justify-center rounded-2xl border shadow-sm ring-8">
                  <Icon className="size-5" />
                </div>
                <p className="text-muted-foreground mt-6 font-mono text-xs">
                  {year ? `${year} · ` : ''}
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="text-foreground mt-2 font-semibold tracking-tight">{title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-6">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </ContentColumn>
    </section>
  );
}
