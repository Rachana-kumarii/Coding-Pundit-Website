import { cn } from '@pundit/ui';

import { ContentColumn } from '@/components';

import {
  HOME_STATS_ITEMS,
  HOME_STATS_LABEL,
  HOME_STATS_NUMBER_LOCALE,
} from './HomeStatsSection.constants';
import type { HomeStats, HomeStatsSectionProps } from './HomeStatsSection.interface';

function hasRealCounts(stats: HomeStats | null | undefined): stats is HomeStats {
  return (
    stats !== null &&
    stats !== undefined &&
    Object.values(stats).every((count) => Number.isSafeInteger(count) && count >= 0)
  );
}

export function HomeStatsSection({ stats }: HomeStatsSectionProps) {
  if (!hasRealCounts(stats)) return null;

  return (
    <section aria-label={HOME_STATS_LABEL} className="py-8 sm:py-12">
      <ContentColumn>
        <dl className="border-border bg-card rounded-card grid grid-cols-2 overflow-hidden border shadow-sm sm:grid-cols-4">
          {HOME_STATS_ITEMS.map(({ key, label }, index) => (
            <div
              key={key}
              className={cn(
                'border-border px-4 py-5 text-center sm:px-6 sm:py-7',
                index % 2 === 1 && 'border-l',
                index >= 2 && 'border-t sm:border-t-0',
                index === 2 && 'sm:border-l',
              )}
            >
              <dt className="text-muted-foreground text-xs font-medium sm:text-sm">{label}</dt>
              <dd className="text-foreground mt-1.5 text-2xl font-semibold tabular-nums sm:text-3xl">
                {stats[key].toLocaleString(HOME_STATS_NUMBER_LOCALE)}
              </dd>
            </div>
          ))}
        </dl>
      </ContentColumn>
    </section>
  );
}
