'use client';

import type { Route } from 'next';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useOptimistic, useRef, useState, useTransition } from 'react';

import type { ProblemListFilters } from '@/features/problems';

import { PROBLEM_LIST_SEARCH_DELAY_MS } from './ProblemListSection.constants';

export function useProblemFilters(filters: ProblemListFilters) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [activeFilters, setActiveFilters] = useOptimistic(filters);

  const urlSearch = filters.search ?? '';
  const [search, setSearch] = useState(urlSearch);
  const [syncedSearch, setSyncedSearch] = useState(urlSearch);
  const [submittedSearch, setSubmittedSearch] = useState(urlSearch);

  const targetFilters = useRef(filters);
  const searchTimer = useRef<number | undefined>(undefined);

  if (urlSearch !== syncedSearch) {
    setSyncedSearch(urlSearch);

    if (urlSearch !== submittedSearch) {
      setSearch(urlSearch);
      setSubmittedSearch(urlSearch);
    }
  }

  useEffect(() => {
    targetFilters.current = filters;
  }, [filters]);

  useEffect(() => () => window.clearTimeout(searchTimer.current), []);

  function applyFilters(changes: ProblemListFilters, mode: 'push' | 'replace' = 'push') {
    const next = { ...targetFilters.current, page: 1, ...changes };
    const params = new URLSearchParams();

    if (next.search) params.set('search', next.search);
    if (next.difficulty) params.set('difficulty', next.difficulty);
    if (next.tag) params.set('tag', next.tag);
    if (next.progress) params.set('progress', next.progress);
    if (next.page > 1) params.set('page', String(next.page));

    const query = params.toString();

    targetFilters.current = next;
    startTransition(() => {
      setActiveFilters(next);
      router[mode](`${pathname}${query ? `?${query}` : ''}` as Route, { scroll: false });
    });
  }

  function changeSearch(value: string) {
    setSearch(value);
    window.clearTimeout(searchTimer.current);
    searchTimer.current = window.setTimeout(() => {
      const nextSearch = value.trim();

      if (nextSearch === (targetFilters.current.search ?? '')) return;

      setSubmittedSearch(nextSearch);
      applyFilters({ search: nextSearch || undefined }, 'replace');
    }, PROBLEM_LIST_SEARCH_DELAY_MS);
  }

  function resetFilters() {
    window.clearTimeout(searchTimer.current);
    setSearch('');
    setSubmittedSearch('');
    applyFilters({
      search: undefined,
      difficulty: undefined,
      tag: undefined,
      progress: undefined,
    });
  }

  return { activeFilters, applyFilters, changeSearch, isPending, resetFilters, search };
}
