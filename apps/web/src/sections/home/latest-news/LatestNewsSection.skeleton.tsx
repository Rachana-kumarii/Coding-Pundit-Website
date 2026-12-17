import { ContentColumn } from '@/components';

import { LATEST_NEWS_SECTION_LABEL } from './LatestNewsSection.constants';

export function LatestNewsSkeleton() {
  return (
    <section
      aria-label={LATEST_NEWS_SECTION_LABEL}
      aria-busy="true"
      className="border-border bg-card border-y"
    >
      <ContentColumn className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-8">
        <div className="bg-muted h-3 w-24 shrink-0 animate-pulse rounded" />
        <div className="flex flex-1 flex-col gap-2">
          <div className="bg-muted h-3 w-full animate-pulse rounded" />
          <div className="bg-muted h-3 w-4/5 animate-pulse rounded" />
        </div>
      </ContentColumn>
    </section>
  );
}
