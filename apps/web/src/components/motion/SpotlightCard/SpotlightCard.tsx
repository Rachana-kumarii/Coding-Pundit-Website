'use client';

import type { PointerEvent } from 'react';

import { Card, cn } from '@pundit/ui';

import type { SpotlightCardProps } from './SpotlightCard.interface';

function trackPointer(event: PointerEvent<HTMLDivElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
}

export function SpotlightCard({ children, className }: SpotlightCardProps) {
  return (
    <div
      onPointerMove={trackPointer}
      className={cn(
        'rounded-card bg-border group/spot relative p-px transition-shadow duration-500 hover:shadow-[var(--shadow-glow)]',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="rounded-card pointer-events-none absolute inset-0 bg-[radial-gradient(260px_circle_at_var(--spot-x)_var(--spot-y),color-mix(in_oklch,var(--color-primary)_45%,transparent),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
      />
      <Card className="relative h-full overflow-hidden rounded-[calc(var(--radius-card)-1px)] border-0 shadow-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_circle_at_var(--spot-x)_var(--spot-y),color-mix(in_oklch,var(--color-primary)_5%,transparent),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        />
        <div className="relative flex h-full flex-col">{children}</div>
      </Card>
    </div>
  );
}
