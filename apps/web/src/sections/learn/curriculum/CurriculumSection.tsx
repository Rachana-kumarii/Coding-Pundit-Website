import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants } from '@pundit/ui';

import { ContentColumn, PageHeader } from '@/components';
import { getLessonSummaries, LessonStatus } from '@/features/learn';

import type { CurriculumSectionProps } from './CurriculumSection.interface';

export async function CurriculumSection({ track }: CurriculumSectionProps) {
  const summaries = await getLessonSummaries();
  const modules = track.modules.map((module) => ({
    module,
    lesson: summaries.find((lesson) => lesson.slug === module.lessonSlug),
  }));
  const lessons = modules.flatMap(({ module, lesson }) => (lesson ? [{ module, lesson }] : []));
  const upcoming = modules.flatMap(({ module, lesson }) => (lesson ? [] : [module]));

  return (
    <>
      <PageHeader
        size="compact"
        eyebrow="Learning path"
        title={track.title}
        description={track.description}
      />
      <ContentColumn className="max-w-4xl py-10 sm:py-12">
        <Link
          href="/learn"
          className="text-muted-foreground hover:text-primary mb-6 inline-flex items-center gap-2 text-sm"
        >
          <ArrowLeft className="size-4" />
          All learning paths
        </Link>

        {lessons.length > 0 ? (
          <ol className="space-y-4">
            {lessons.map(({ module, lesson }) => (
              <li key={module.number}>
                <Link
                  href={lesson.href}
                  className="border-border bg-card hover:border-primary/50 rounded-card focus-visible:outline-primary group flex items-center gap-5 border p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 sm:p-6"
                >
                  <span className="bg-primary/10 text-primary font-display flex size-12 shrink-0 items-center justify-center rounded-xl font-semibold">
                    {module.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-semibold tracking-tight">{module.title}</h2>
                    <p className="text-muted-foreground mt-1 text-sm leading-6">
                      {lesson.description}
                    </p>
                    <div className="mt-2">
                      <LessonStatus lesson={lesson} />
                    </div>
                  </div>
                  <ArrowRight className="text-primary size-5 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <div className="bg-ink text-ink-foreground rounded-card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">
                Our lessons are on the way. Start today anyway.
              </h2>
              <p className="text-ink-foreground/70 mt-2 text-sm leading-6">
                We picked the best free sites for this path.
              </p>
            </div>
            <Link href={track.resourcesHref} className={buttonVariants({ variant: 'light' })}>
              Open resources
              <ArrowRight />
            </Link>
          </div>
        )}

        {upcoming.length > 0 && (
          <section className="mt-12">
            <h2 className="text-muted-foreground text-sm font-medium">Coming soon</h2>
            <ul className="divide-border mt-2 divide-y">
              {upcoming.map((module) => (
                <li key={module.number} className="flex gap-5 py-4">
                  <span className="text-muted-foreground font-mono text-sm">{module.number}</span>
                  <div>
                    <h3 className="font-medium">{module.title}</h3>
                    <p className="text-muted-foreground mt-0.5 text-sm">
                      {module.topics.join(' · ')}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </ContentColumn>
    </>
  );
}
