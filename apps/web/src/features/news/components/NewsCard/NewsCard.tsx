import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { Badge, Card, cn } from '@pundit/ui';

import { formatNewsDateLong } from '../../lib/format-news-date';

import { NEWS_CATEGORY_ICONS } from './NewsCard.constants';
import type { NewsCardProps } from './NewsCard.interface';

export function NewsCard({ article, variant = 'default' }: NewsCardProps) {
  const isLead = variant === 'lead';
  const Icon = NEWS_CATEGORY_ICONS[article.category];

  const card = (
    <Card
      id={article.slug}
      className={cn(
        'h-full overflow-hidden transition-colors',
        isLead && 'md:flex-row',
        article.link && 'group-hover:border-primary/40',
      )}
    >
      <div
        className={cn(
          'bg-ink text-gold flex shrink-0 items-center justify-center',
          isLead ? 'h-40 md:h-auto md:w-2/5' : 'h-24',
        )}
      >
        <Icon className={isLead ? 'size-16' : 'size-9'} strokeWidth={1.5} />
      </div>
      <div className={cn('flex flex-1 flex-col', isLead ? 'p-6 sm:p-10' : 'p-6')}>
        <div className="flex flex-wrap items-center gap-3">
          <Badge>{article.category}</Badge>
          <time dateTime={article.publishedAt} className="text-muted-foreground text-xs">
            {formatNewsDateLong(article.publishedAt)}
          </time>
        </div>
        <h2
          className={cn(
            'text-foreground mt-4 text-balance font-semibold tracking-tight',
            isLead ? 'text-2xl sm:text-3xl' : 'text-lg leading-snug',
          )}
        >
          {article.headline}
        </h2>
        <p className={cn('text-muted-foreground mt-3', isLead ? 'leading-7' : 'text-sm leading-6')}>
          {article.summary}
        </p>
        {article.link && (
          <span className="text-primary mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium">
            {article.link.label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        )}
      </div>
    </Card>
  );

  if (!article.link) return card;

  return (
    <Link
      href={article.link.href}
      className="rounded-card focus-visible:outline-primary group block h-full focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      {card}
    </Link>
  );
}
