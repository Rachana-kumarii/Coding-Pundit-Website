import { cn } from '../../lib/cn/cn';

import type { EmptyStateProps } from './EmptyState.interface';

export function EmptyState({ icon, title, description, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'rounded-card border-border bg-card/60 flex flex-col items-center gap-3 border border-dashed px-6 py-14 text-center',
        className,
      )}
    >
      {icon && (
        <div className="bg-secondary text-primary flex size-12 items-center justify-center rounded-2xl [&_svg]:size-5">
          {icon}
        </div>
      )}
      <p className="text-foreground font-medium">{title}</p>
      {description && <p className="text-muted-foreground max-w-sm text-sm">{description}</p>}
    </div>
  );
}
