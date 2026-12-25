import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { buttonVariants } from '@pundit/ui';

import { ContentColumn } from '@/components';
import { getLessonSummaries, toLessonSummary } from '@/features/learn';

import { LessonBlock } from './blocks';
import { LearnCodeEditor } from './LearnCodeEditor';
import { LessonContents } from './LessonContents';
import { LessonPractice } from './LessonPractice';
import { LessonQuiz } from './LessonQuiz';
import type { LessonSectionProps } from './LessonSection.interface';
import { TopicTracker } from './TopicTracker';

const PANEL_CLASSES = 'border-border bg-card rounded-card border p-5 sm:p-7';

const HEADING_CLASSES = 'mb-5 text-2xl font-semibold tracking-tight';

export async function LessonSection({ lesson }: LessonSectionProps) {
  const trackLessons = (await getLessonSummaries()).filter(
    (item) => item.trackId === lesson.trackId,
  );
  const nextLesson = trackLessons[trackLessons.findIndex((item) => item.slug === lesson.slug) + 1];

  return (
    <ContentColumn className="py-8 sm:py-10">
      <Link
        href="/learn/dsa"
        className="text-muted-foreground hover:text-primary mb-6 inline-flex items-center gap-2 text-sm"
      >
        <ArrowLeft className="size-4" />
        All DSA lessons
      </Link>

      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{lesson.title}</h1>
        <p className="text-muted-foreground mt-3 max-w-2xl leading-7">{lesson.description}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <LessonContents lesson={toLessonSummary(lesson)} />

        <div className="min-w-0 space-y-6">
          {lesson.topics.map((topic) => (
            <section key={topic.id} id={topic.id} className={PANEL_CLASSES}>
              <h2 className={HEADING_CLASSES}>{topic.title}</h2>
              <div className="space-y-5">
                {topic.diagram && (
                  <figure>
                    <div className="bg-muted relative aspect-video overflow-hidden rounded-2xl">
                      <Image
                        src={topic.diagram.imageUrl}
                        alt={topic.diagram.alt}
                        fill
                        unoptimized
                        className="object-contain"
                      />
                    </div>
                    {topic.diagram.caption && (
                      <figcaption className="text-muted-foreground mt-2 text-center text-sm">
                        {topic.diagram.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
                {topic.blocks.map((block, index) => (
                  <LessonBlock key={index} block={block} />
                ))}
              </div>
              <TopicTracker lessonSlug={lesson.slug} topicId={topic.id} />
            </section>
          ))}

          <section id="quiz" className={PANEL_CLASSES}>
            <h2 className={HEADING_CLASSES}>Quick check</h2>
            <LessonQuiz questions={lesson.quiz} />
          </section>

          <section id="try-it" className={PANEL_CLASSES}>
            <LearnCodeEditor starterCode={lesson.starterCode} />
          </section>

          <section id="practice" className={PANEL_CLASSES}>
            <h2 className={HEADING_CLASSES}>Practice questions</h2>
            <LessonPractice problems={lesson.practice} />
          </section>

          <Link
            href={nextLesson?.href ?? '/practice'}
            className="bg-ink text-ink-foreground rounded-card focus-visible:outline-primary group flex flex-col justify-between gap-5 p-6 focus-visible:outline-2 focus-visible:outline-offset-4 sm:flex-row sm:items-center sm:p-8"
          >
            <div>
              <p className="text-gold font-mono text-xs uppercase tracking-[0.2em]">
                {nextLesson ? 'Next lesson' : 'What now'}
              </p>
              <p className="font-display mt-2 text-xl font-semibold tracking-tight">
                {nextLesson?.title ?? 'Use it on real problems'}
              </p>
            </div>
            <span className={buttonVariants({ variant: 'light', size: 'lg' })}>
              {nextLesson ? 'Keep going' : 'Start practising'}
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </div>
    </ContentColumn>
  );
}
