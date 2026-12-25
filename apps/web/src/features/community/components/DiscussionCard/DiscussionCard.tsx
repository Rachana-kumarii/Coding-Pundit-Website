import { ArrowRight, MessageCircle, ThumbsUp } from 'lucide-react';
import Link from 'next/link';

import { Badge, Card } from '@pundit/ui';

import { getDiscussionAnchor } from '../../lib/get-discussion-anchor';

import {
  DISCUSSION_CARD_AUTHOR_ROLE,
  DISCUSSION_CARD_COMMENT_LABELS,
  DISCUSSION_CARD_VOTE_LABELS,
} from './DiscussionCard.constants';
import type { DiscussionCardProps } from './DiscussionCard.interface';

export function DiscussionCard({
  id,
  title,
  excerpt,
  categoryName,
  tags,
  author,
  votes,
  comments,
  icon,
  link,
}: DiscussionCardProps) {
  const initials = author
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');

  return (
    <Link
      id={getDiscussionAnchor(id)}
      href={link.href}
      className="rounded-card focus-visible:outline-primary group block h-full focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <Card className="group-hover:border-primary/40 h-full p-5 transition-all duration-300 group-hover:shadow-lg sm:p-6">
        <div className="flex items-center gap-3">
          <div className="bg-secondary text-primary flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-foreground truncate text-sm font-medium">{author}</p>
            <p className="text-muted-foreground text-xs">{DISCUSSION_CARD_AUTHOR_ROLE}</p>
          </div>
        </div>
        <h2 className="text-foreground mt-4 font-semibold leading-snug tracking-tight">{title}</h2>
        <p className="text-muted-foreground mt-2 text-sm leading-6">{excerpt}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge variant="secondary" className="gap-1.5 [&_svg]:size-3.5">
            {icon}
            {categoryName}
          </Badge>
          {tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
        <div className="text-muted-foreground border-border mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t pt-4 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <ThumbsUp className="size-4" />
            {votes}{' '}
            {votes === 1 ? DISCUSSION_CARD_VOTE_LABELS.one : DISCUSSION_CARD_VOTE_LABELS.other}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MessageCircle className="size-4" />
            {comments}{' '}
            {comments === 1
              ? DISCUSSION_CARD_COMMENT_LABELS.one
              : DISCUSSION_CARD_COMMENT_LABELS.other}
          </span>
          <span className="text-primary ml-auto inline-flex items-center gap-1.5 font-medium">
            {link.label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Card>
    </Link>
  );
}
