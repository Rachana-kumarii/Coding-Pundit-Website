import Link from 'next/link';
import { ArrowLeft, BookOpen, Code2, ExternalLink, GitBranch } from 'lucide-react';

import { ContentColumn } from '@/components';

import {
  RESOURCE_GROUPS,
  RESOURCES_DESCRIPTION,
  RESOURCES_TITLE,
} from './ResourcesSection.constants';

export function ResourcesSection() {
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
          Learning Path 04
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{RESOURCES_TITLE}</h1>
        <p className="text-muted-foreground mt-5 max-w-3xl leading-7">{RESOURCES_DESCRIPTION}</p>
      </section>

      <section className="mb-12 grid gap-4 sm:grid-cols-3">
        {[
          { icon: BookOpen, label: 'Resource Categories', value: '05' },
          { icon: GitBranch, label: 'Learning Platforms', value: '14' },
          { icon: Code2, label: 'Learning Areas', value: '04' },
        ].map((item) => {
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

      <div className="space-y-12">
        {RESOURCE_GROUPS.map((group) => {
          const Icon = group.icon;

          return (
            <section key={group.title}>
              <div className="mb-5 flex items-start gap-3">
                <div className="bg-primary/10 text-primary rounded-lg p-3">
                  <Icon className="size-5" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{group.title}</h2>
                  <p className="text-muted-foreground mt-1 text-sm">{group.description}</p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {group.resources.map((resource) => (
                  <article
                    key={resource.name}
                    className="border-border bg-card hover:border-primary/50 rounded-xl border p-5 transition-colors"
                  >
                    <h3 className="font-semibold">{resource.name}</h3>
                    <p className="text-muted-foreground mt-2 min-h-12 text-sm leading-6">
                      {resource.description}
                    </p>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary mt-5 inline-flex items-center gap-2 text-sm font-medium"
                    >
                      Visit Resource
                      <ExternalLink className="size-4" />
                    </a>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </ContentColumn>
  );
}
