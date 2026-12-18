'use client';

import type { Route } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Code2, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import { buttonVariants, EmptyState, Input } from '@pundit/ui';

import { ContentColumn } from '@/components';
import {
  DIFFICULTIES,
  DIFFICULTY_LABELS,
  DifficultyBadge,
  getNextProblem,
  getUserProblemProgress,
} from '@/features/problems';
import type { Problem, ProblemProgress } from '@/features/problems';
import { getActiveSession } from '@/features/auth';

interface ProblemListViewProps {
  problems: Problem[];
  hasError: boolean;
}

const FILTERS = ['ALL', ...DIFFICULTIES] as const;

export function ProblemListView({ problems, hasError }: ProblemListViewProps) {
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState<(typeof FILTERS)[number]>('ALL');
  const [progress, setProgress] = useState<ProblemProgress[]>([]);
  const [isProgressReady, setIsProgressReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadProgress() {
      try {
        const session = await getActiveSession();

        if (!session || !active) return;

        const userProgress = await getUserProblemProgress();

        if (active) setProgress(userProgress);
      } catch {
        if (active) setProgress([]);
      } finally {
        if (active) setIsProgressReady(true);
      }
    }

    void loadProgress();

    return () => {
      active = false;
    };
  }, []);

  const progressByProblemId = useMemo(
    () => new Map(progress.map((item) => [item.problem.id, item])),
    [progress],
  );

  const visibleProblems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return problems.filter((problem) => {
      const matchesDifficulty = difficulty === 'ALL' || problem.difficulty === difficulty;

      const searchableText = [
        problem.title,
        problem.description,
        ...problem.tags.map(({ tag }) => tag.name),
      ]
        .join(' ')
        .toLowerCase();

      return matchesDifficulty && searchableText.includes(query);
    });
  }, [problems, search, difficulty]);

  const nextProblem = getNextProblem(problems, progressByProblemId);

  const countByFilter = {
    ALL: problems.length,
    EASY: problems.filter((problem) => problem.difficulty === 'EASY').length,
    MEDIUM: problems.filter((problem) => problem.difficulty === 'MEDIUM').length,
    HARD: problems.filter((problem) => problem.difficulty === 'HARD').length,
  };

  if (problems.length === 0) {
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

  return (
    <ContentColumn className="space-y-8 py-10 sm:py-12">
      {!isProgressReady && (
        <div
          aria-hidden="true"
          className="bg-muted rounded-card h-56 motion-safe:animate-pulse sm:h-40"
        />
      )}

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

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by difficulty" className="flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={difficulty === item}
              onClick={() => setDifficulty(item)}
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
        <div className="relative lg:w-80">
          <Search className="text-muted-foreground pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2" />
          <Input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search problems or topics"
            aria-label="Search problems"
            className="pl-11"
          />
        </div>
      </div>

      {visibleProblems.length === 0 ? (
        <EmptyState
          icon={<Code2 />}
          title="No matching problems"
          description="Try another search or difficulty."
        />
      ) : (
        <ul className="border-border bg-card divide-border rounded-card divide-y overflow-hidden border">
          {visibleProblems.map((problem) => {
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
    </ContentColumn>
  );
}
