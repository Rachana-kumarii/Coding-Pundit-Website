import { getSearchIndex, SEARCH_INDEX_CACHE_CONTROL } from '@/features/search';

export async function GET(): Promise<Response> {
  const index = await getSearchIndex();

  return Response.json(index, {
    headers: { 'Cache-Control': index.hasFailed ? 'no-store' : SEARCH_INDEX_CACHE_CONTROL },
  });
}
