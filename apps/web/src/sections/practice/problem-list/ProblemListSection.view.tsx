'use client';

import type { Route } from 'next';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowRight, CheckCircle2, Code2, Search } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { buttonVariants, EmptyState, Input } from '@pundit/ui';

import { ContentColumn } from '@/components';
import {
  DIFFICULTIES,
  DIFFICULTY_LABELS,
  DifficultyBadge,
  getNextProblem,
  getProblemTopics,
  getUserProblemProgress,
} from '@/features/problems';
import type {
  Problem,
  ProblemListFilters,
  ProblemProgress,
  ProblemTopic,
} from '@/features/problems';
import { getActiveSession } from '@/features/auth';

interface ProblemListViewProps {
  problems: Problem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  difficultyCounts: {
    ALL: number;
    EASY: number;
    MEDIUM: number;
    HARD: number;
  };
  initialFilters: ProblemListFilters;
  hasError: boolean;
}

const FILTERS = ['ALL', ...DIFFICULTIES] as const;

export function ProblemListView({
  problems,
  pagination,
  difficultyCounts,
  initialFilters,
  hasError,
}: ProblemListViewProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(initialFilters.search ?? '');
  const [difficulty, setDifficulty] = useState<(typeof FILTERS)[number]>(
    initialFilters.difficulty ?? 'ALL',
  );
  const [tag, setTag] = useState(initialFilters.tag ?? '');
  const [progressFilter, setProgressFilter] = useState(initialFilters.progress ?? '');
  const [topics, setTopics] = useState<ProblemTopic[]>([]);
  const [progress, setProgress] = useState<ProblemProgress[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isProgressReady, setIsProgressReady] = useState(false);

  const updateUrl = useCallback(
    (updates: Record<string, string | undefined>) => {
      const params = new URLSearchParams(searchParams.toString());

      for (const [key, value] of Object.entries(updates)) {
        if (value) params.set(key, value);
        else params.delete(key);
      }

      const query = params.toString();
      router.push(`${pathname}${query ? `?${query}` : ''}` as Route, {
        scroll: false,
      });
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    setSearch(initialFilters.search ?? '');
    setDifficulty(initialFilters.difficulty ?? 'ALL');
    setTag(initialFilters.tag ?? '');
    setProgressFilter(initialFilters.progress ?? '');
  }, [
    initialFilters.search,
    initialFilters.difficulty,
    initialFilters.tag,
    initialFilters.progress,
  ]);

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        const [session, availableTopics] = await Promise.all([
          getActiveSession(),
          getProblemTopics(),
        ]);

        if (!active) return;

        setTopics(availableTopics);

        if (session) {
          setIsAuthenticated(true);
          const userProgress = await getUserProblemProgress();

          if (active) setProgress(userProgress);
        }
      } catch {
        if (active) setProgress([]);
      } finally {
        if (active) setIsProgressReady(true);
      }
    }

    void loadData();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (search.trim() !== (initialFilters.search ?? '')) {
        updateUrl({ search: search.trim() || undefined, page: undefined });
      }
    }, 350);

    return () => window.clearTimeout(timer);
  }, [search, initialFilters.search, updateUrl]);

  const progressByProblemId = useMemo(
    () => new Map(progress.map((item) => [item.problem.id, item])),
    [progress],
  );

  const nextProblem = getNextProblem(problems, progressByProblemId);

  const countByFilter = difficultyCounts;

  const resetFilters = () => {
    setSearch('');
    setDifficulty('ALL');
    setTag('');
    setProgressFilter('');
    updateUrl({
      search: undefined,
      difficulty: undefined,
      tag: undefined,
      progress: undefined,
      page: undefined,
    });
  };

  return (
    <ContentColumn className="space-y-8 py-10 sm:py-12">
      {isProgressReady && nextProblem && (
        <Link
          href={`/practice/${nextProblem.problem.slug}` as Route}
          className="bg-ink text-ink-foreground rounded-card focus-visible:outline-primary group flex min-h-56 flex-col justify-between gap-6 p-6 focus-visible:outline-2 focus-visible:outline-offset-4 sm:min-h-40 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="min-w-0">
            <p className="text-gold font-mono text-xs uppercase tracking-[0.2em]">
              {nextProblem.isStarted ? 'Finish what you started' : 'Solve this next'}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              {nextProblem.problem.title}
            </h2>
            <p className="text-ink-foreground/70 mt-2 text-sm">
              {[
                DIFFICULTY_LABELS[nextProblem.problem.difficulty],
                ...nextProblem.problem.tags.slice(0, 2).map(({ tag }) => tag.name),
              ].join(' · ')}
            </p>
          </div>
          <span className={buttonVariants({ variant: 'light', size: 'lg' })}>
            {nextProblem.isStarted ? 'Continue' : 'Start solving'}
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      )}

      {!isProgressReady && (
        <div aria-hidden="true" className="bg-muted rounded-card h-24 motion-safe:animate-pulse" />
      )}

      <div className="space-y-4">
        <div role="group" aria-label="Filter by difficulty" className="flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={difficulty === item}
              onClick={() => {
                const value = item === 'ALL' ? undefined : item;
                setDifficulty(item);
                updateUrl({ difficulty: value, page: undefined });
              }}
              className={buttonVariants({
                variant: difficulty === item ? 'primary' : 'outline',
                size: 'sm',
              })}
            >
              {item === 'ALL' ? 'All' : DIFFICULTY_LABELS[item]}
              <span className="tabular-nums opacity-70">{countByFilter[item]}</span>
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative">
            <Search className="text-muted-foreground pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2" />
            <Input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search problems or topics"
              aria-label="Search problems or topics"
              className="pl-11"
            />
          </div>

          <select
            value={tag}
            onChange={(event) => {
              setTag(event.target.value);
              updateUrl({ tag: event.target.value || undefined, page: undefined });
            }}
            aria-label="Filter by topic"
            className="border-input bg-background text-foreground focus-visible:outline-primary h-10 w-full rounded-md border px-3 text-sm focus-visible:outline-2"
          >
            <option value="">All topics</option>
            {topics.map((topic) => (
              <option key={topic.slug} value={topic.slug}>
                {topic.name} ({topic.count})
              </option>
            ))}
          </select>

          {isAuthenticated && (
            <select
              value={progressFilter}
              onChange={(event) => {
                setProgressFilter(event.target.value);
                updateUrl({
                  progress: event.target.value || undefined,
                  page: undefined,
                });
              }}
              aria-label="Filter by solving status"
              className="border-input bg-background text-foreground focus-visible:outline-primary h-10 w-full rounded-md border px-3 text-sm focus-visible:outline-2"
            >
              <option value="">All statuses</option>
              <option value="SOLVED">Solved</option>
              <option value="UNSOLVED">Unsolved</option>
            </select>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-muted-foreground text-sm">{pagination.total} problems found</p>
          <button
            type="button"
            onClick={resetFilters}
            className="text-primary text-sm font-medium underline-offset-4 hover:underline"
          >
            Reset filters
          </button>
        </div>
      </div>

      {hasError ? (
        <EmptyState
          icon={<Code2 />}
          title="Unable to load problems"
          description="Try again in a little while."
        />
      ) : problems.length === 0 ? (
        <EmptyState
          icon={<Code2 />}
          title="No matching problems"
          description="Try another search or reset your filters."
        />
      ) : (
        <ul className="border-border bg-card divide-border rounded-card divide-y overflow-hidden border">
          {problems.map((problem) => {
            const status = progressByProblemId.get(problem.id)?.status;

            return (
              <li key={problem.id}>
                <Link
                  href={`/practice/${problem.slug}` as Route}
                  className="hover:bg-muted/60 focus-visible:bg-muted group flex items-center gap-4 px-5 py-4 transition-colors focus-visible:outline-none"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-foreground flex items-center gap-2 font-medium">
                      {problem.title}
                      {status === 'SOLVED' && (
                        <CheckCircle2
                          aria-label="Solved"
                          className="text-primary size-4 shrink-0"
                        />
                      )}
                      {status === 'ATTEMPTED' && (
                        <span className="bg-primary/10 text-primary rounded-full px-2 py-0.5 text-xs">
                          Attempted
                        </span>
                      )}
                    </p>
                    <p className="text-muted-foreground mt-1 truncate text-sm">
                      {problem.tags.length > 0
                        ? problem.tags.map(({ tag }) => tag.name).join(' · ')
                        : problem.description}
                    </p>
                  </div>
                  <DifficultyBadge difficulty={problem.difficulty} />
                  <ArrowRight className="text-muted-foreground group-hover:text-primary hidden size-4 shrink-0 transition-transform group-hover:translate-x-1 sm:block" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {pagination.totalPages > 1 && (
        <nav
          aria-label="Problem pagination"
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <p className="text-muted-foreground text-sm">
            Page {pagination.page} of {pagination.totalPages}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={pagination.page <= 1}
              onClick={() => updateUrl({ page: String(pagination.page - 1) })}
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              Previous
            </button>
            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => updateUrl({ page: String(pagination.page + 1) })}
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              Next
            </button>
          </div>
        </nav>
      )}

      {!hasError && problems.length === 0 && pagination.total === 0 && (
        <div className="text-center">
          <Link href="/learn/dsa" className={buttonVariants()}>
            Learn DSA meanwhile
            <ArrowRight />
          </Link>
        </div>
      )}
    </ContentColumn>
  );
}
