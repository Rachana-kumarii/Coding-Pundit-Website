'use client';

import { useCallback, useRef, useState } from 'react';

import { fetchSearchIndex } from '../lib/fetch-search-index';
import type { SearchIndex } from '../types/search.types';

const FAILED_INDEX: SearchIndex = { groups: [], hasFailed: true };

export function useSearchIndex() {
  const [index, setIndex] = useState<SearchIndex | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const isRequested = useRef(false);

  const loadIndex = useCallback(async () => {
    if (isRequested.current) return;

    isRequested.current = true;
    setIsLoading(true);

    const nextIndex = await fetchSearchIndex().catch(() => FAILED_INDEX);

    isRequested.current = !nextIndex.hasFailed;
    setIndex((current) => (nextIndex.groups.length > 0 || !current ? nextIndex : current));
    setIsLoading(false);
  }, []);

  return { index, isLoading, loadIndex };
}
