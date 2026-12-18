import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { Badge, Card } from '@pundit/ui';

import type { DiscussionCardProps } from './DiscussionCard.interface';

export function DiscussionCard({
  title,
  excerpt,
  categoryName,
  tag,
  icon,
  link,
}: DiscussionCardProps) {
  return (
    <Link
      href={link.href}
      className="rounded-card focus-visible:outline-primary group block h-full focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <Card className="group-hover:border-primary/40 h-full p-5 transition-all duration-300 group-hover:shadow-lg sm:p-6">
        <div className="flex items-center gap-3">
          <div className="bg-secondary text-primary flex size-10 shrink-0 items-center justify-center rounded-xl [&_svg]:size-5">
            {icon}
          </div>
          <Badge>{categoryName}</Badge>
          <Badge variant="outline">{tag}</Badge>
        </div>
        <h2 className="text-foreground mt-4 font-semibold leading-snug tracking-tight">{title}</h2>
        <p className="text-muted-foreground mt-2 text-sm leading-6">{excerpt}</p>
        <span className="text-primary mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium">
          {link.label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Card>
    </Link>
  );
}
