import { formatNewsDate, getLatestNews } from '@/features/news';

import {
  LATEST_NEWS_SECTION_EMPTY_MESSAGE,
  LATEST_NEWS_SECTION_LABEL,
  LATEST_NEWS_SECTION_LIMIT,
} from './LatestNewsSection.constants';
import type { NewsTickerItem } from './LatestNewsSection.interface';
import { LatestNewsView } from './LatestNewsSection.view';

export async function LatestNewsSection() {
  const articles = await getLatestNews(LATEST_NEWS_SECTION_LIMIT).catch(() => []);

  if (articles.length === 0) {
    return (
      <section aria-label={LATEST_NEWS_SECTION_LABEL} className="border-border bg-card border-y">
        <p className="text-muted-foreground mx-auto max-w-6xl px-5 py-5 text-sm sm:px-8">
          {LATEST_NEWS_SECTION_EMPTY_MESSAGE}
        </p>
      </section>
    );
  }

  const items: NewsTickerItem[] = articles.map((article) => ({
    id: article.id,
    headline: article.headline,
    publishedLabel: formatNewsDate(article.publishedAt),
  }));

  return <LatestNewsView items={items} />;
}
