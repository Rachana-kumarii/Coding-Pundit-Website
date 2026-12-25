import { Newspaper } from 'lucide-react';

import { EmptyState } from '@pundit/ui';

import { ContentColumn, PageHeader } from '@/components';
import { getAllNews, NewsCard } from '@/features/news';

import {
  NEWS_LIST_SECTION_DESCRIPTION,
  NEWS_LIST_SECTION_EMPTY_MESSAGE,
  NEWS_LIST_SECTION_EYEBROW,
  NEWS_LIST_SECTION_HEADING,
} from './NewsListSection.constants';

export async function NewsListSection() {
  const [lead, ...others] = await getAllNews();

  return (
    <>
      <PageHeader
        size="compact"
        eyebrow={NEWS_LIST_SECTION_EYEBROW}
        title={NEWS_LIST_SECTION_HEADING}
        description={NEWS_LIST_SECTION_DESCRIPTION}
      />
      <ContentColumn className="space-y-5 py-10 sm:py-12">
        {!lead ? (
          <EmptyState icon={<Newspaper />} title={NEWS_LIST_SECTION_EMPTY_MESSAGE} />
        ) : (
          <>
            <NewsCard article={lead} variant="lead" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </>
        )}
      </ContentColumn>
    </>
  );
}
