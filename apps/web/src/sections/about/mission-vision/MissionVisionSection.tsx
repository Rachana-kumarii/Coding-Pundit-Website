import { Card } from '@pundit/ui';

import { ContentColumn, SectionHeader } from '@/components';

import {
  MISSION_VISION_EYEBROW,
  MISSION_VISION_STATEMENTS,
  MISSION_VISION_TITLE,
  MISSION_VISION_VALUES,
} from './MissionVisionSection.constants';

export function MissionVisionSection() {
  return (
    <section className="py-24 sm:py-28">
      <ContentColumn>
        <SectionHeader
          eyebrow={MISSION_VISION_EYEBROW}
          title={MISSION_VISION_TITLE}
          align="center"
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {MISSION_VISION_STATEMENTS.map(({ label, title, description, icon: Icon }) => (
            <Card
              key={label}
              className="reveal group relative overflow-hidden p-8 transition-all duration-500 hover:shadow-2xl sm:p-10"
            >
              <div className="bg-primary/10 absolute -right-16 -top-16 size-48 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-150" />
              <div className="bg-primary text-primary-foreground relative flex size-12 items-center justify-center rounded-2xl">
                <Icon className="size-6" />
              </div>
              <p className="text-primary relative mt-8 font-mono text-xs uppercase tracking-[0.2em]">
                {label}
              </p>
              <h3 className="text-foreground relative mt-3 text-2xl font-semibold tracking-tight">
                {title}
              </h3>
              <p className="text-muted-foreground relative mt-4 leading-7">{description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {MISSION_VISION_VALUES.map(({ title, description, icon: Icon }) => (
            <Card key={title} className="reveal p-7">
              <Icon className="text-primary size-6" />
              <h4 className="text-foreground mt-5 font-semibold tracking-tight">{title}</h4>
              <p className="text-muted-foreground mt-2 text-sm leading-6">{description}</p>
            </Card>
          ))}
        </div>
      </ContentColumn>
    </section>
  );
}
