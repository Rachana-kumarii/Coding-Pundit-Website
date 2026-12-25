import Link from 'next/link';
import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react';

import { ContentColumn, PageHeader } from '@/components';
import { getLearnResourceGroups } from '@/features/learn';

import {
  RESOURCE_ICONS,
  RESOURCES_DESCRIPTION,
  RESOURCES_TITLE,
} from './ResourcesSection.constants';

export async function ResourcesSection() {
  const groups = await getLearnResourceGroups();

  return (
    <>
      <PageHeader
        size="compact"
        eyebrow="Learn"
        title={RESOURCES_TITLE}
        description={RESOURCES_DESCRIPTION}
      />
      <ContentColumn className="py-10 sm:py-12">
        <Link
          href="/learn"
          className="text-muted-foreground hover:text-primary mb-8 inline-flex items-center gap-2 text-sm"
        >
          <ArrowLeft className="size-4" />
          All learning paths
        </Link>

        <div className="space-y-12">
          {groups.map((group) => {
            const Icon = RESOURCE_ICONS[group.id] ?? BookOpen;

            return (
              <section key={group.id} id={group.id}>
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
                    <a
                      key={resource.name}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-border bg-card hover:border-primary/50 focus-visible:outline-primary group rounded-xl border p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <h3 className="group-hover:text-primary flex items-center justify-between gap-3 font-semibold">
                        {resource.name}
                        <ExternalLink className="text-muted-foreground group-hover:text-primary size-4 shrink-0" />
                      </h3>
                      <p className="text-muted-foreground mt-2 text-sm leading-6">
                        {resource.description}
                      </p>
                    </a>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </ContentColumn>
    </>
  );
}
