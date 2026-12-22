import { Info } from 'lucide-react';

import { Badge } from '@pundit/ui';

import { ContentColumn, PageHeader } from '@/components';
import { getDiscussionCategories, getDiscussions } from '@/features/community';

import { HighlightsSection } from '../highlights';

import {
  DISCUSSIONS_DESCRIPTION,
  DISCUSSIONS_EYEBROW,
  DISCUSSIONS_PREVIEW_NOTICE,
  DISCUSSIONS_TITLE,
} from './DiscussionsSection.constants';
import type { DiscussionListItem } from './DiscussionsSection.interface';
import { DiscussionsView } from './DiscussionsSection.view';

export async function DiscussionsSection() {
  const [categories, discussions] = await Promise.all([
    getDiscussionCategories(),
    getDiscussions(),
  ]);

  const categoryNames = new Map(categories.map((category) => [category.id, category.name]));

  const items: DiscussionListItem[] = discussions.map((discussion) => ({
    id: discussion.id,
    title: discussion.title,
    excerpt: discussion.excerpt,
    categoryId: discussion.categoryId,
    categoryName: categoryNames.get(discussion.categoryId) ?? discussion.categoryId,
    tags: discussion.tags,
    author: discussion.author,
    votes: discussion.votes,
    comments: discussion.comments,
    createdAt: discussion.createdAt,
    link: discussion.link,
  }));

  const categoryOptions = categories
    .map((category) => ({
      ...category,
      count: items.filter((item) => item.categoryId === category.id).length,
    }))
    .filter((category) => category.count > 0);

  return (
    <>
      <PageHeader
        size="compact"
        eyebrow={DISCUSSIONS_EYEBROW}
        title={DISCUSSIONS_TITLE}
        description={DISCUSSIONS_DESCRIPTION}
      >
        <Badge variant="outline" className="bg-card">
          <Info />
          {DISCUSSIONS_PREVIEW_NOTICE}
        </Badge>
      </PageHeader>

      <ContentColumn className="py-10 sm:py-12">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8">
          <DiscussionsView categories={categoryOptions} discussions={items} />

          <HighlightsSection />
        </div>
      </ContentColumn>
    </>
  );
}
