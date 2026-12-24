'use client';

import type { Route } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Code2, Search } from 'lucide-react';
import { useEffect, useState } from 'react';

import { buttonVariants, cn, EmptyState, Input } from '@pundit/ui';

import { ContentColumn } from '@/components';
import {
  DIFFICULTIES,
  DIFFICULTY_LABELS,
  DifficultyBadge,
  getProblemTopics,
} from '@/features/problems';
import type { ProblemTopic } from '@/features/problems';

import { NextProblemCard } from './NextProblemCard';
import { PracticeContinueLearning } from './PracticeContinueLearning';
import { PracticeStats } from './PracticeStats';
import { EMPTY_PROBLEM_PAGE, PROBLEM_LIST_SELECT_CLASSES } from './ProblemListSection.constants';
import type { ProblemListViewProps } from './ProblemListSection.interface';
import { usePracticeProgress } from './use-practice-progress';
import { useProblemFilters } from './use-problem-filters';

const FILTERS = ['ALL', ...DIFFICULTIES] as const;

export function ProblemListView({
  problemPage,
  difficultyCounts,
  filters,
  hasError,
  tracks,
  lessons,
}: ProblemListViewProps) {
  const [topics, setTopics] = useState<ProblemTopic[]>([]);
  const { activeFilters, applyFilters, changeSearch, isPending, resetFilters, search } =
    useProblemFilters(filters);
  const { filtered, isReady, nextProblem, progressByProblemId, session, stats } =
    usePracticeProgress(filters);

  useEffect(() => {
    let active = true;

    getProblemTopics()
      .then((items) => {
        if (active) setTopics(items);
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  if (hasError || difficultyCounts.ALL === 0) {
    return (
      <ContentColumn className="py-10 sm:py-12">
        <EmptyState
          icon={<Code2 />}
          title={hasError ? 'Unable to load problems' : 'No problems published yet'}
          description={
            hasError
              ? 'Please try again in a little while.'
              : 'Published coding problems will appear here once they are added.'
          }
        />
        <div className="mt-6 text-center">
          <Link href="/learn/dsa" className={buttonVariants()}>
            Learn DSA meanwhile
            <ArrowRight />
          </Link>
        </div>
      </ContentColumn>
    );
  }

  const usesProgressFilter = Boolean(filters.progress) && session !== 'guest';
  const isListLoading = usesProgressFilter && !filtered;
  const hasListError = usesProgressFilter && filtered?.problemPage === null;
  const { data: problems, pagination } = usesProgressFilter
    ? (filtered?.problemPage ?? EMPTY_PROBLEM_PAGE)
    : problemPage;
  const hasFilters = Boolean(
    activeFilters.search || activeFilters.difficulty || activeFilters.tag || activeFilters.progress,
  );

  return (
    <ContentColumn className="space-y-8 py-10 sm:py-12">
      {!isReady && (
        <div
          aria-hidden="true"
          className="bg-muted rounded-card h-56 motion-safe:animate-pulse sm:h-40"
        />
      )}

      {isReady && nextProblem && (
        <NextProblemCard problem={nextProblem.problem} isStarted={nextProblem.isStarted} />
      )}

      <div className="space-y-4">
        <div role="group" aria-label="Filter by difficulty" className="flex flex-wrap gap-2">
          {FILTERS.map((item) => {
            const isActive = (activeFilters.difficulty ?? 'ALL') === item;

            return (
              <button
                key={item}
                type="button"
                aria-pressed={isActive}
                onClick={() => applyFilters({ difficulty: item === 'ALL' ? undefined : item })}
                className={buttonVariants({
                  variant: isActive ? 'primary' : 'outline',
                  size: 'sm',
                })}
              >
                {item === 'ALL' ? 'All' : DIFFICULTY_LABELS[item]}
                <span className="tabular-nums opacity-70">{difficultyCounts[item]}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative">
            <Search className="text-muted-foreground pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2" />
            <Input
              type="search"
              value={search}
              onChange={(event) => changeSearch(event.target.value)}
              placeholder="Search problems or topics"
              aria-label="Search problems or topics"
              maxLength={100}
              className="pl-11"
            />
          </div>

          <select
            value={activeFilters.tag ?? ''}
            onChange={(event) => applyFilters({ tag: event.target.value || undefined })}
            aria-label="Filter by topic"
            className={PROBLEM_LIST_SELECT_CLASSES}
          >
            <option value="">All topics</option>
            {topics.map((topic) => (
              <option key={topic.slug} value={topic.slug}>
                {topic.name} ({topic.count})
              </option>
            ))}
          </select>

          {session === 'member' && (
            <select
              value={activeFilters.progress ?? ''}
              onChange={(event) =>
                applyFilters({
                  progress:
                    event.target.value === 'SOLVED' || event.target.value === 'UNSOLVED'
                      ? event.target.value
                      : undefined,
                })
              }
              aria-label="Filter by solving status"
              className={PROBLEM_LIST_SELECT_CLASSES}
            >
              <option value="">Solved and unsolved</option>
              <option value="SOLVED">Solved</option>
              <option value="UNSOLVED">Unsolved</option>
            </select>
          )}
        </div>

        <div className="flex min-h-5 flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-muted-foreground text-sm">
            {isListLoading
              ? 'Loading problems...'
              : hasListError
                ? 'Problems could not be loaded'
                : `${pagination.total} ${pagination.total === 1 ? 'problem' : 'problems'} found`}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-primary cursor-pointer text-sm font-medium underline-offset-4 hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {isListLoading ? (
        <div aria-hidden="true" className="bg-muted rounded-card h-80 motion-safe:animate-pulse" />
      ) : problems.length === 0 ? (
        <EmptyState
          icon={<Code2 />}
          title={hasListError ? 'Unable to load problems' : 'No matching problems'}
          description={
            hasListError
              ? 'Please try again in a little while.'
              : 'Try another search or reset your filters.'
          }
        />
      ) : (
        <ul
          className={cn(
            'border-border bg-card divide-border rounded-card divide-y overflow-hidden border transition-opacity',
            isPending && 'opacity-60',
          )}
        >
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

      {(pagination.totalPages > 1 || pagination.page > 1) && (
        <nav
          aria-label="Problem pages"
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <p className="text-muted-foreground text-sm">
            Page {pagination.page} of {pagination.totalPages}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={isPending || pagination.page <= 1}
              onClick={() =>
                applyFilters({
                  page: Math.max(1, Math.min(pagination.page - 1, pagination.totalPages)),
                })
              }
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              Previous
            </button>
            <button
              type="button"
              disabled={isPending || pagination.page >= pagination.totalPages}
              onClick={() => applyFilters({ page: pagination.page + 1 })}
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              Next
            </button>
          </div>
        </nav>
      )}

      <PracticeStats session={session} isReady={isReady} stats={stats} />
      <PracticeContinueLearning tracks={tracks} lessons={lessons} />
    </ContentColumn>
  );
}
