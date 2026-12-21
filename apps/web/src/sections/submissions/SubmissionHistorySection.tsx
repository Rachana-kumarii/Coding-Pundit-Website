'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Activity, CheckCircle2, Clock3, Code2, HardDrive, RefreshCw } from 'lucide-react';

import type {
  SubmissionHistoryItem,
  SubmissionHistoryQuery,
  SubmissionStats,
} from '@pundit/contracts';

import { ContentColumn, PageHeader } from '@/components';
import { getActiveSession } from '@/features/auth';
import { getSubmissionHistory, getSubmissionStats } from '@/features/problems';

const STATUSES = [
  'QUEUED',
  'PROCESSING',
  'ACCEPTED',
  'WRONG_ANSWER',
  'TIME_LIMIT_EXCEEDED',
  'MEMORY_LIMIT_EXCEEDED',
  'COMPILATION_ERROR',
  'RUNTIME_ERROR',
  'INTERNAL_ERROR',
] as const;

const FIELD_CLASSES =
  'border-border bg-background text-foreground h-10 rounded-lg border px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15';

function formatStatus(status: string) {
  return status.replaceAll('_', ' ');
}

function statusClasses(status: string) {
  if (status === 'ACCEPTED') return 'bg-emerald-500/10 text-emerald-600';
  if (status === 'WRONG_ANSWER' || status.endsWith('_ERROR')) {
    return 'bg-rose-500/10 text-rose-600';
  }
  if (status.includes('TIME_LIMIT') || status.includes('MEMORY_LIMIT')) {
    return 'bg-amber-500/10 text-amber-600';
  }
  return 'bg-muted text-muted-foreground';
}

export function SubmissionHistorySection() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [items, setItems] = useState<SubmissionHistoryItem[]>([]);
  const [stats, setStats] = useState<SubmissionStats | null>(null);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [mode, setMode] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadHistory() {
      setLoading(true);
      setError('');

      try {
        const session = await getActiveSession();

        if (!active) return;

        if (!session) {
          setAuthenticated(false);
          setItems([]);
          setStats(null);
          setLoading(false);
          return;
        }

        setAuthenticated(true);

        const query: Partial<SubmissionHistoryQuery> = {
          page,
          limit: 10,
          ...(status ? { status: status as SubmissionHistoryQuery['status'] } : {}),
          ...(mode ? { mode: mode as SubmissionHistoryQuery['mode'] } : {}),
        };

        const [history, submissionStats] = await Promise.all([
          getSubmissionHistory(query),
          getSubmissionStats(),
        ]);

        if (!active) return;

        setItems(history.data);
        setTotal(history.pagination.total);
        setTotalPages(Math.max(1, history.pagination.totalPages));
        setStats(submissionStats);
      } catch {
        if (active) setError('Unable to load submission history. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadHistory();

    return () => {
      active = false;
    };
  }, [page, status, mode, retryKey]);

  return (
    <>
      <PageHeader
        eyebrow="Your coding activity"
        title="Submission History"
        description="Review your attempts, execution results and problem-solving progress."
      />

      <ContentColumn className="py-10 sm:py-14">
        {authenticated === false ? (
          <div className="border-border bg-card rounded-xl border p-8 text-center">
            <Code2 className="text-muted-foreground mx-auto size-9" />
            <h2 className="text-foreground mt-4 text-xl font-semibold">
              Sign in to view your submissions
            </h2>
            <p className="text-muted-foreground mt-2 text-sm">
              Your coding attempts and progress will appear here.
            </p>
            <Link
              href="/login"
              className="bg-primary text-primary-foreground mt-6 inline-flex h-10 items-center rounded-lg px-5 text-sm font-medium"
            >
              Log in
            </Link>
          </div>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: 'Total submissions',
                  value: stats?.totalSubmissions ?? 0,
                  icon: Activity,
                },
                {
                  label: 'Accepted',
                  value: stats?.acceptedSubmissions ?? 0,
                  icon: CheckCircle2,
                },
                {
                  label: 'Problems solved',
                  value: stats?.solvedProblems ?? 0,
                  icon: Code2,
                },
                {
                  label: 'Acceptance rate',
                  value: `${(stats?.acceptanceRate ?? 0).toFixed(1)}%`,
                  icon: CheckCircle2,
                },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="border-border bg-card rounded-xl border p-4">
                  <div className="text-muted-foreground flex items-center justify-between text-sm">
                    {label}
                    <Icon className="size-4" />
                  </div>
                  <p className="text-foreground mt-3 text-2xl font-semibold tabular-nums">
                    {loading || !stats ? '—' : value}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-border bg-card mt-8 flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-foreground font-semibold">All attempts</h2>
                <p className="text-muted-foreground mt-1 text-sm">{total} records found</p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <select
                  aria-label="Filter by status"
                  value={status}
                  onChange={(event) => {
                    setStatus(event.target.value);
                    setPage(1);
                  }}
                  className={FIELD_CLASSES}
                >
                  <option value="">All statuses</option>
                  {STATUSES.map((item) => (
                    <option key={item} value={item}>
                      {formatStatus(item)}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by mode"
                  value={mode}
                  onChange={(event) => {
                    setMode(event.target.value);
                    setPage(1);
                  }}
                  className={FIELD_CLASSES}
                >
                  <option value="">All modes</option>
                  <option value="TEST">Test</option>
                  <option value="SUBMIT">Submit</option>
                </select>
              </div>
            </div>

            {error ? (
              <div className="border-border bg-card mt-5 rounded-xl border p-8 text-center">
                <p className="text-rose-600">{error}</p>
                <button
                  type="button"
                  onClick={() => setRetryKey((current) => current + 1)}
                  className="text-primary mt-3 inline-flex items-center gap-2 text-sm font-medium"
                >
                  <RefreshCw className="size-4" />
                  Retry
                </button>
              </div>
            ) : loading ? (
              <div className="border-border text-muted-foreground mt-5 rounded-xl border p-10 text-center text-sm">
                Loading submission history...
              </div>
            ) : items.length === 0 ? (
              <div className="border-border bg-card mt-5 rounded-xl border p-10 text-center">
                <Code2 className="text-muted-foreground mx-auto size-8" />
                <h3 className="text-foreground mt-3 font-semibold">No submissions found</h3>
                <p className="text-muted-foreground mt-1 text-sm">
                  Try another filter or solve a problem to get started.
                </p>
                <Link
                  href="/practice"
                  className="text-primary mt-4 inline-block text-sm font-medium"
                >
                  Explore problems
                </Link>
              </div>
            ) : (
              <div className="border-border mt-5 overflow-hidden rounded-xl border">
                <div className="bg-muted/40 text-muted-foreground hidden grid-cols-[minmax(0,1fr)_110px_100px_100px_130px] gap-4 px-5 py-3 text-xs font-medium uppercase tracking-wide lg:grid">
                  <span>Problem</span>
                  <span>Mode</span>
                  <span>Status</span>
                  <span>Test cases</span>
                  <span className="text-right">Submitted</span>
                </div>

                <div className="divide-border divide-y">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="hover:bg-muted/30 focus-within:bg-muted/30 group relative grid gap-3 px-5 py-4 transition lg:grid-cols-[minmax(0,1fr)_110px_100px_100px_130px] lg:items-center lg:gap-4"
                    >
                      <div className="min-w-0">
                        <Link
                          href={`/practice/${item.problem.slug}`}
                          className="text-foreground hover:text-primary font-medium transition"
                        >
                          {item.problem.title}
                        </Link>
                        <p className="text-muted-foreground mt-1 text-xs">
                          {item.language} · {item.problem.difficulty}
                        </p>
                        <p className="text-muted-foreground mt-1 break-all font-mono text-[10px]">
                          {item.id}
                        </p>
                        <Link
                          href={`/submissions/${item.id}`}
                          aria-label={`View submission details for ${item.problem.title}`}
                          className="text-primary relative z-10 mt-2 inline-block text-xs font-medium hover:underline"
                        >
                          View details →
                        </Link>
                        <Link
                          href={`/submissions/${item.id}`}
                          aria-label={`Open ${item.problem.title} submission`}
                          tabIndex={-1}
                          aria-hidden="true"
                          className="focus-visible:outline-primary absolute inset-0 rounded-lg focus-visible:outline-2"
                        />
                      </div>

                      <span className="text-muted-foreground text-sm">{item.mode}</span>

                      <span
                        className={`w-fit rounded-full px-2.5 py-1 text-xs font-medium ${statusClasses(item.status)}`}
                      >
                        {formatStatus(item.status)}
                      </span>

                      <span className="text-foreground text-sm tabular-nums">
                        {item.passedTestCases}/{item.totalTestCases}
                      </span>

                      <div className="text-muted-foreground flex flex-wrap gap-x-3 gap-y-1 text-xs lg:justify-end">
                        <span className="inline-flex items-center gap-1">
                          <Clock3 className="size-3" />
                          {item.executionTimeMs == null ? '—' : `${item.executionTimeMs} ms`}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <HardDrive className="size-3" />
                          {item.memoryUsedKB == null ? '—' : `${item.memoryUsedKB} KB`}
                        </span>
                        <span className="w-full lg:text-right">
                          {new Date(item.createdAt).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!loading && !error && totalPages > 1 && (
              <div className="mt-5 flex items-center justify-between">
                <p className="text-muted-foreground text-sm">
                  Page {page} of {totalPages}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((current) => current - 1)}
                    className="border-border text-foreground h-9 rounded-lg border px-3 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((current) => current + 1)}
                    className="border-border text-foreground h-9 rounded-lg border px-3 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </ContentColumn>
    </>
  );
}
