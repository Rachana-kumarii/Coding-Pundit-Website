import { ContentColumn } from '@/components';

export interface HomeStats {
  members: number;
  problemsSolved: number;
  events: number;
  projects: number;
}

interface HomeStatsSectionProps {
  stats?: HomeStats | null;
}

function hasRealCounts(stats: HomeStats | null | undefined): stats is HomeStats {
  return (
    stats !== null &&
    stats !== undefined &&
    Object.values(stats).every((count) => Number.isSafeInteger(count) && count >= 0)
  );
}

export function HomeStatsSection({ stats }: HomeStatsSectionProps) {
  if (!hasRealCounts(stats)) return null;

  const items = [
    { label: 'Members', value: stats.members },
    { label: 'Problems solved', value: stats.problemsSolved },
    { label: 'Events', value: stats.events },
    { label: 'Projects', value: stats.projects },
  ];

  return (
    <section aria-label="Coding Pundit in numbers" className="py-8 sm:py-12">
      <ContentColumn>
        <dl className="border-border bg-card grid grid-cols-2 overflow-hidden rounded-2xl border shadow-sm sm:grid-cols-4">
          {items.map(({ label, value }, index) => (
            <div
              key={label}
              className={`px-4 py-5 text-center sm:px-6 sm:py-7 ${
                index > 0 ? 'border-border border-l-0 sm:border-l' : ''
              } ${index >= 2 ? 'border-border border-t sm:border-t-0' : ''} ${
                index % 2 === 1 ? 'border-border border-l' : ''
              }`}
            >
              <dt className="text-muted-foreground text-xs font-medium sm:text-sm">{label}</dt>
              <dd className="text-foreground mt-1.5 text-2xl font-semibold tabular-nums sm:text-3xl">
                {value.toLocaleString('en-IN')}
              </dd>
            </div>
          ))}
        </dl>
      </ContentColumn>
    </section>
  );
}
