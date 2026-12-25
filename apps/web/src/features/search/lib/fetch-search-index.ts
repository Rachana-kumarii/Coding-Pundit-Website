import { SEARCH_INDEX_PATH } from '../constants';
import { searchIndexSchema } from '../schemas/search.schema';
import type { SearchIndex } from '../types/search.types';

export async function fetchSearchIndex(): Promise<SearchIndex> {
  const response = await fetch(SEARCH_INDEX_PATH);

  if (!response.ok) throw new Error(`Search index request failed with ${response.status}`);

  return searchIndexSchema.parse(await response.json());
}
