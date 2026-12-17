import { ContentColumn, SectionHeader } from '@/components';

import {
  CLUB_STORY_CARD_SUBTITLE,
  CLUB_STORY_CARD_TITLE,
  CLUB_STORY_DESCRIPTION,
  CLUB_STORY_EYEBROW,
  CLUB_STORY_HIGHLIGHTS,
  CLUB_STORY_PARAGRAPHS,
  CLUB_STORY_TITLE,
} from './ClubStorySection.constants';

export function ClubStorySection() {
  return (
    <section id="our-story" className="border-border bg-muted/60 border-y py-24 sm:py-28">
      <ContentColumn className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="reveal bg-ink text-ink-foreground relative overflow-hidden rounded-3xl p-8 shadow-2xl sm:p-12">
          <div className="bg-primary/40 absolute -right-20 -top-20 size-72 rounded-full blur-3xl" />
          <div className="bg-gold/15 absolute -bottom-24 -left-10 size-60 rounded-full blur-3xl" />
          <h3 className="relative text-3xl font-semibold tracking-tight sm:text-4xl">
            {CLUB_STORY_CARD_TITLE}
            <span className="text-gold block">{CLUB_STORY_CARD_SUBTITLE}</span>
          </h3>
          {CLUB_STORY_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph} className="text-ink-foreground/70 relative mt-6 leading-8">
              {paragraph}
            </p>
          ))}
        </div>

        <div>
          <SectionHeader
            eyebrow={CLUB_STORY_EYEBROW}
            title={CLUB_STORY_TITLE}
            description={CLUB_STORY_DESCRIPTION}
          />
          <ul className="-mt-4 flex flex-col gap-6">
            {CLUB_STORY_HIGHLIGHTS.map(({ title, description, icon: Icon }) => (
              <li key={title} className="reveal flex gap-4">
                <div className="bg-card border-border text-primary flex size-11 shrink-0 items-center justify-center rounded-xl border shadow-sm">
                  <Icon className="size-5" />
                </div>
                <div>
                  <h3 className="text-foreground font-semibold tracking-tight">{title}</h3>
                  <p className="text-muted-foreground mt-1 text-sm leading-6">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </ContentColumn>
    </section>
  );
}
