import { MessagesSquare } from 'lucide-react';

import { Badge, Card } from '@pundit/ui';

import type { DiscussionCardProps } from './DiscussionCard.interface';

export function DiscussionCard({ title, excerpt, categoryName, tag }: DiscussionCardProps) {
  return (
    <Card className="hover:border-primary/30 flex-row gap-5 p-5 transition-all duration-500 hover:shadow-lg sm:p-6">
      <div className="bg-secondary text-primary flex size-11 shrink-0 items-center justify-center rounded-xl">
        <MessagesSquare className="size-5" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-foreground font-semibold tracking-tight">{title}</h3>
        <p className="text-muted-foreground mt-2 text-sm leading-6">{excerpt}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge>{categoryName}</Badge>
          <Badge variant="outline">{tag}</Badge>
        </div>
      </div>
    </Card>
  );
}
