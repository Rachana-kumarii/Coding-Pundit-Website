import type { NewsArticle } from '../../interfaces/news.interface';

export interface NewsCardProps {
  article: NewsArticle;
  variant?: 'default' | 'lead';
}
