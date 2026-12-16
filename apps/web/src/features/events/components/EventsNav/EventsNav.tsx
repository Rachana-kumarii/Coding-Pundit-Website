import Link from 'next/link';

import { cn } from '@pundit/ui';

import { EVENTS_NAV_ITEMS } from './EventsNav.constants';
import type { EventsNavProps } from './EventsNav.interface';

export function EventsNav({ activeTab }: EventsNavProps) {
  return (
    <nav
      aria-label="Events navigation"
      className="border-border bg-card/85 inline-flex max-w-full items-center gap-1 rounded-full border p-1 shadow-sm backdrop-blur-sm"
    >
      {EVENTS_NAV_ITEMS.map((item) => {
        const isCurrent = item.key === activeTab;

        return (
          <Link
            key={item.key}
            href={item.href}
            aria-current={isCurrent ? 'page' : undefined}
            className={cn(
              'focus-visible:ring-ring rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2',
              isCurrent
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/60',
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
