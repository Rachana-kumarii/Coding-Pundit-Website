import { SEARCH_GROUP_IDS, SEARCH_SOURCE_TIMEOUT_MS } from '../constants';
import { withTimeout } from '../lib/with-timeout';
import type { SearchGroupId, SearchIndex, SearchItem } from '../types/search.types';

import {
  getContestItems,
  getDiscussionItems,
  getEventItems,
  getLearnItems,
  getNewsItems,
  getPageItems,
  getPhotoItems,
  getProblemItems,
  getResourceItems,
  getTeamItems,
} from './search-items.api';

const SEARCH_SOURCES: Record<SearchGroupId, () => Promise<SearchItem[]>> = {
  pages: getPageItems,
  learn: getLearnItems,
  problems: getProblemItems,
  events: getEventItems,
  contests: getContestItems,
  discussions: getDiscussionItems,
  team: getTeamItems,
  news: getNewsItems,
  resources: getResourceItems,
  photos: getPhotoItems,
};

export async function getSearchIndex(): Promise<SearchIndex> {
  const results = await Promise.all(
    SEARCH_GROUP_IDS.map(async (id) => ({
      id,
      items: await withTimeout(SEARCH_SOURCES[id](), SEARCH_SOURCE_TIMEOUT_MS).catch(() => null),
    })),
  );

  return {
    groups: results.map(({ id, items }) => ({ id, items: items ?? [] })),
    hasFailed: results.some(({ items }) => items === null),
  };
}
