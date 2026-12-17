'use client';

import Link from 'next/link';
import type { Route } from 'next';
import { Search, Code2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import { cn, EmptyState } from '@pundit/ui';

import { ContentColumn } from '@/components';
import { getUserProblemProgress } from '@/features/problems';
import type { Problem, ProblemProgress } from '@/features/problems';
import { getActiveSession } from '@/features/auth';

interface ProblemListViewProps {
  problems: Problem[];
  hasError: boolean;
}

const FIELD_CLASSES =
  'border-border bg-background text-foreground h-11 rounded-lg border px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15';

const DIFFICULTIES = ['ALL', 'EASY', 'MEDIUM', 'HARD'] as const;

export function ProblemListView({ problems, hasError }: ProblemListViewProps) {
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState<(typeof DIFFICULTIES)[number]>('ALL');
  const [progress, setProgress] = useState<ProblemProgress[]>([]);

  useEffect(() => {
    let active = true;

    async function loadProgress() {
      try {
        const session = await getActiveSession();

        if (!session || !active) return;

        const userProgress = await getUserProblemProgress();

        if (active) setProgress(userProgress);
      } catch {
        // Keep the public problem list usable if progress is unavailable.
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

  const counts = {
    total: problems.length,
    easy: problems.filter((problem) => problem.difficulty === 'EASY').length,
    medium: problems.filter((problem) => problem.difficulty === 'MEDIUM').length,
    hard: problems.filter((problem) => problem.difficulty === 'HARD').length,
  };

  return (
    <ContentColumn className="py-12 sm:py-16">
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          { label: 'Total problems', value: counts.total },
          { label: 'Easy', value: counts.easy },
          { label: 'Medium', value: counts.medium },
          { label: 'Hard', value: counts.hard },
        ].map((item) => (
          <div key={item.label} className="border-border bg-card rounded-xl border p-4">
            <p className="text-muted-foreground text-sm">{item.label}</p>
            <p className="text-foreground mt-2 text-2xl font-semibold tabular-nums">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="border-border bg-card mt-8 flex flex-col gap-3 rounded-xl border p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="text-muted-foreground absolute left-3 top-1/2 size-4 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search problems or topics..."
            aria-label="Search problems"
            className={cn(FIELD_CLASSES, 'w-full pl-9')}
          />
        </div>

        <select
          value={difficulty}
          onChange={(event) => setDifficulty(event.target.value as (typeof DIFFICULTIES)[number])}
          aria-label="Filter by difficulty"
          className={cn(FIELD_CLASSES, 'sm:w-44')}
        >
          {DIFFICULTIES.map((item) => (
            <option key={item} value={item}>
              {item === 'ALL' ? 'All difficulties' : item}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-8">
        {hasError ? (
          <EmptyState
            icon={<Code2 />}
            title="Unable to load problems"
            description="The problem service is currently unavailable. Please try again later."
          />
        ) : visibleProblems.length === 0 ? (
          <EmptyState
            icon={<Code2 />}
            title={problems.length === 0 ? 'No problems published yet' : 'No matching problems'}
            description={
              problems.length === 0
                ? 'Published coding problems will appear here once they are added.'
                : 'Try changing your search or difficulty filter.'
            }
          />
        ) : (
          <div className="border-border overflow-hidden rounded-xl border">
            <div className="bg-muted/40 text-muted-foreground hidden grid-cols-[minmax(0,1fr)_120px_100px] gap-4 px-5 py-3 text-xs font-medium uppercase tracking-wide sm:grid">
              <span>Problem</span>
              <span>Difficulty</span>
              <span className="text-right">Topics</span>
            </div>

            <div className="divide-border divide-y">
              {visibleProblems.map((problem) => (
                <Link
                  key={problem.id}
                  href={`/practice/${problem.slug}` as Route}
                  className="hover:bg-muted/30 grid gap-3 px-5 py-4 transition sm:grid-cols-[minmax(0,1fr)_120px_100px] sm:items-center sm:gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-foreground font-medium">{problem.title}</p>
                      {progressByProblemId.get(problem.id)?.status === 'SOLVED' && (
                        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600">
                          Solved
                        </span>
                      )}
                      {progressByProblemId.get(problem.id)?.status === 'ATTEMPTED' && (
                        <span className="bg-primary/10 text-primary rounded-full px-2 py-0.5 text-xs font-medium">
                          Attempted
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">
                      {problem.description}
                    </p>
                  </div>

                  <span
                    className={cn(
                      'w-fit rounded-full px-2.5 py-1 text-xs font-medium',
                      problem.difficulty === 'EASY' && 'bg-emerald-500/10 text-emerald-600',
                      problem.difficulty === 'MEDIUM' && 'bg-amber-500/10 text-amber-600',
                      problem.difficulty === 'HARD' && 'bg-rose-500/10 text-rose-600',
                    )}
                  >
                    {problem.difficulty}
                  </span>

                  <div className="flex flex-wrap justify-start gap-1 sm:justify-end">
                    {problem.tags.slice(0, 2).map(({ tag }) => (
                      <span
                        key={tag.id}
                        className="bg-muted text-muted-foreground rounded-md px-2 py-1 text-xs"
                      >
                        {tag.name}
                      </span>
                    ))}
                    {problem.tags.length > 2 && (
                      <span className="text-muted-foreground self-center text-xs">
                        +{problem.tags.length - 2}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </ContentColumn>
  );
}
