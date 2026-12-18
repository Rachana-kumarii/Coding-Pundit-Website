import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Clock3, Layers3 } from 'lucide-react';

import { ContentColumn } from '@/components';

import type { CurriculumSectionProps } from './CurriculumSection.interface';

export function CurriculumSection({ track }: CurriculumSectionProps) {
  const stats = [
    { icon: BookOpen, label: 'Modules', value: String(track.modules.length).padStart(2, '0') },
    { icon: Layers3, label: 'Learning Level', value: 'Beginner to Advanced' },
    { icon: Clock3, label: 'Estimated Duration', value: track.duration },
  ];

  return (
    <ContentColumn className="py-12 sm:py-16">
      <Link
        href="/learn"
        className="text-muted-foreground hover:text-primary mb-8 inline-flex items-center gap-2 text-sm"
      >
        <ArrowLeft className="size-4" />
        Back to Learning Paths
      </Link>

      <section className="mb-12">
        <p className="text-primary mb-3 font-mono text-xs uppercase tracking-[0.2em]">
          Learning Path {track.number}
        </p>

        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{track.title}</h1>

        <p className="text-muted-foreground mt-5 max-w-3xl leading-7">{track.description}</p>
      </section>

      <section className="mb-12 grid gap-4 sm:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="border-border bg-card rounded-xl border p-5">
              <Icon className="text-primary mb-3 size-5" />
              <p className="text-muted-foreground text-sm">{item.label}</p>
              <p className="mt-1 font-semibold">{item.value}</p>
            </div>
          );
        })}
      </section>

      <section>
        <div className="mb-7">
          <h2 className="text-2xl font-semibold">Course Curriculum</h2>
          <p className="text-muted-foreground mt-2 text-sm">{track.curriculumNote}</p>
        </div>

        <div className="space-y-4">
          {track.modules.map((module) => (
            <article
              key={module.number}
              className="border-border bg-card rounded-xl border p-5 sm:p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <span className="text-primary font-mono text-sm">{module.number}</span>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{module.title}</h3>
                  <p className="text-muted-foreground mt-2 text-sm leading-6">
                    {module.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {module.topics.map((topic) => (
                      <span
                        key={topic}
                        className="border-border text-muted-foreground rounded-full border px-3 py-1 text-xs"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <div className="border-border mt-5 flex items-center justify-between border-t pt-4">
                    <span className="text-muted-foreground text-xs">{module.duration}</span>

                    {module.href ? (
                      <Link
                        href={module.href}
                        className="text-primary inline-flex items-center gap-2 text-sm font-medium"
                      >
                        Start Learning
                        <ArrowRight className="size-4" />
                      </Link>
                    ) : (
                      <span className="text-muted-foreground text-xs">Coming soon</span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </ContentColumn>
  );
}
