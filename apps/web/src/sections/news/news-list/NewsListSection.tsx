import { Newspaper } from 'lucide-react';

import { EmptyState } from '@pundit/ui';

import { ContentColumn, PageHeader } from '@/components';
import { formatNewsDate, getAllNews } from '@/features/news';

import {
  NEWS_LIST_SECTION_DESCRIPTION,
  NEWS_LIST_SECTION_EMPTY_MESSAGE,
  NEWS_LIST_SECTION_EYEBROW,
  NEWS_LIST_SECTION_HEADING,
} from './NewsListSection.constants';

export async function NewsListSection() {
  const articles = await getAllNews();

  return (
    <>
      <PageHeader
        eyebrow={NEWS_LIST_SECTION_EYEBROW}
        title={NEWS_LIST_SECTION_HEADING}
        description={NEWS_LIST_SECTION_DESCRIPTION}
      />
      <ContentColumn className="max-w-3xl py-20">
        {articles.length === 0 ? (
          <EmptyState icon={<Newspaper />} title={NEWS_LIST_SECTION_EMPTY_MESSAGE} />
        ) : (
          <ol className="border-border relative flex flex-col gap-12 border-l pl-8">
            {articles.map((article) => (
              <li key={article.id} className="reveal relative">
                <span className="bg-primary ring-background absolute -left-[2.3rem] top-1.5 size-2.5 rounded-full ring-4" />
                <time
                  dateTime={article.publishedAt}
                  className="text-primary font-mono text-xs uppercase tracking-wider"
                >
                  {formatNewsDate(article.publishedAt)}
                </time>
                <h2 className="text-foreground mt-2 text-xl font-semibold tracking-tight">
                  {article.headline}
                </h2>
                <p className="text-muted-foreground mt-2 leading-7">{article.summary}</p>
              </li>
            ))}
          </ol>
        )}
      </ContentColumn>
    </>
  );
}
