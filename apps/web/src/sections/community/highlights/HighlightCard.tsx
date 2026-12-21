import { Card } from '@pundit/ui';

import type { HighlightCardProps } from './HighlightCard.interface';

export function HighlightCard({ icon: Icon, title, description, children }: HighlightCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-3">
        <div className="bg-secondary text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
          <Icon className="size-5" />
        </div>
        <h3 className="font-semibold tracking-tight">{title}</h3>
      </div>
      <p className="text-muted-foreground mt-3 text-sm leading-6">{description}</p>
      {children}
    </Card>
  );
}
