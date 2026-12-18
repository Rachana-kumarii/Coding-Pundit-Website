import { Megaphone, Presentation, Trophy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { NewsCategory } from '../../interfaces/news.interface';

export const NEWS_CATEGORY_ICONS: Record<NewsCategory, LucideIcon> = {
  Achievement: Trophy,
  Announcement: Megaphone,
  Workshop: Presentation,
};
