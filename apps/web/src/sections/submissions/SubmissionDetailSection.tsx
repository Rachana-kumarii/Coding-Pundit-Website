'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Code2,
  HardDrive,
  EyeOff,
  Copy,
  Check,
  Maximize2,
  Minimize2,
} from 'lucide-react';

import type { SubmissionDetail } from '@pundit/contracts';

import { ContentColumn, PageHeader } from '@/components';
import { getActiveSession } from '@/features/auth';
import { getSubmissionDetail, JUDGE_OUTAGE_MESSAGE } from '@/features/problems';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="bg-muted text-muted-foreground flex h-[520px] items-center justify-center text-sm">
      Loading source code...
    </div>
  ),
});

function getMonacoLanguage(language: string): string {
  const normalized = language.trim().toLowerCase();
  const languages: Record<string, string> = {
    java: 'java',
    'c++': 'cpp',
    cpp: 'cpp',
    python: 'python',
    python3: 'python',
    javascript: 'javascript',
    js: 'javascript',
    typescript: 'typescript',
    ts: 'typescript',
    c: 'c',
    csharp: 'csharp',
    'c#': 'csharp',
    go: 'go',
    rust: 'rust',
  };

  return languages[normalized] ?? 'plaintext';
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

function formatStatus(status: string) {
  return status.replaceAll('_', ' ');
}

export function SubmissionDetailSection() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [submission, setSubmission] = useState<SubmissionDetail | null>(null);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [isCodeFullscreen, setIsCodeFullscreen] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError('');

      try {
        const session = await getActiveSession();

        if (!active) return;

        if (!session) {
          setAuthenticated(false);
          setLoading(false);
          return;
        }

        setAuthenticated(true);

        const result = await getSubmissionDetail(id);

        if (active) setSubmission(result);
      } catch {
        if (active) setError('Submission not found or unable to load it.');
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!isCodeFullscreen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsCodeFullscreen(false);
    };

    window.addEventListener('keydown', closeOnEscape);

    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isCodeFullscreen]);

  if (loading) {
    return (
      <ContentColumn className="py-16">
        <p className="text-muted-foreground text-center text-sm">Loading submission details...</p>
      </ContentColumn>
    );
  }

  if (authenticated === false) {
    return (
      <ContentColumn className="py-16">
        <div className="border-border bg-card rounded-xl border p-8 text-center">
          <h2 className="text-foreground text-xl font-semibold">Sign in to view this submission</h2>
          <Link href="/login" className="text-primary mt-4 inline-block text-sm font-medium">
            Log in
          </Link>
        </div>
      </ContentColumn>
    );
  }

  if (error || !submission) {
    return (
      <ContentColumn className="py-16">
        <div className="border-border bg-card rounded-xl border p-8 text-center">
          <p className="text-rose-600">{error || 'Submission not found.'}</p>
          <Link href="/submissions" className="text-primary mt-4 inline-block text-sm font-medium">
            Back to history
          </Link>
        </div>
      </ContentColumn>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow={`${submission.mode} submission`}
        title={submission.problem.title}
        description={`${submission.problem.difficulty} · ${submission.language} · ${new Date(submission.createdAt).toLocaleString('en-IN')}`}
      />

      <ContentColumn className="py-10 sm:py-14">
        <Link
          href="/submissions"
          className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-2 text-sm transition"
        >
          <ArrowLeft className="size-4" />
          Back to submission history
        </Link>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: 'Verdict',
              value: formatStatus(submission.status),
              icon: CheckCircle2,
            },
            {
              label: 'Test cases',
              value: `${submission.passedTestCases}/${submission.totalTestCases}`,
              icon: Code2,
            },
            {
              label: 'Execution time',
              value: submission.executionTimeMs == null ? '—' : `${submission.executionTimeMs} ms`,
              icon: Clock3,
            },
            {
              label: 'Memory used',
              value: submission.memoryUsedKB == null ? '—' : `${submission.memoryUsedKB} KB`,
              icon: HardDrive,
            },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="border-border bg-card rounded-xl border p-4">
              <p className="text-muted-foreground flex items-center justify-between text-sm">
                {label}
                <Icon className="size-4" />
              </p>
              <p className="text-foreground mt-3 text-lg font-semibold">{value}</p>
            </div>
          ))}
        </div>

        <div className="border-border bg-card mt-8 overflow-hidden rounded-xl border">
          <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b p-5">
            <h2 className="text-foreground font-semibold">Test case results</h2>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${statusClasses(submission.status)}`}
            >
              {formatStatus(submission.status)}
            </span>
          </div>

          {submission.status === 'INTERNAL_ERROR' && (
            <p className="border-border text-muted-foreground border-b p-5 text-sm">
              {JUDGE_OUTAGE_MESSAGE}
            </p>
          )}

          <div className="divide-border divide-y">
            {submission.results.map((result) => (
              <div
                key={result.testCaseOrder}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-foreground text-sm font-medium">
                      Test case {result.testCaseOrder + 1}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClasses(result.status)}`}
                    >
                      {formatStatus(result.status)}
                    </span>
                    {result.isHidden && (
                      <span className="text-muted-foreground inline-flex items-center gap-1 text-xs">
                        <EyeOff className="size-3" />
                        Hidden
                      </span>
                    )}
                  </div>

                  {result.isHidden && !result.compileOutput ? (
                    <p className="text-muted-foreground mt-2 text-xs">
                      Output is hidden for this test case.
                    </p>
                  ) : (
                    <div className="mt-3 space-y-2">
                      {result.stdout && (
                        <div>
                          <p className="text-muted-foreground mb-1 text-xs">Output</p>
                          <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
                            {result.stdout}
                          </pre>
                        </div>
                      )}
                      {result.stderr && (
                        <div>
                          <p className="mb-1 text-xs text-rose-600">Error</p>
                          <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
                            {result.stderr}
                          </pre>
                        </div>
                      )}
                      {result.compileOutput && (
                        <div>
                          <p className="mb-1 text-xs text-rose-600">Compile output</p>
                          <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
                            {result.compileOutput}
                          </pre>
                        </div>
                      )}
                      {!result.stdout && !result.stderr && !result.compileOutput && (
                        <p className="text-muted-foreground mt-2 text-xs">No output available.</p>
                      )}
                    </div>
                  )}
                </div>

                <div className="text-muted-foreground flex shrink-0 gap-3 text-xs">
                  <span>
                    {result.executionTimeMs == null ? '—' : `${result.executionTimeMs} ms`}
                  </span>
                  <span>{result.memoryUsedKB == null ? '—' : `${result.memoryUsedKB} KB`}</span>
                  <span>
                    {result.status === 'ACCEPTED' ? result.points : 0}/{result.points} pts
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`border-border overflow-hidden border ${
            isCodeFullscreen ? 'bg-background fixed inset-0 z-50 flex flex-col' : 'mt-8 rounded-xl'
          }`}
        >
          <div className="bg-muted/40 border-border flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
            <div>
              <h2 className="text-foreground font-semibold">Submitted source code</h2>
              <p className="text-muted-foreground mt-1 text-xs">
                {submission.language} · Read only
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(submission.sourceCode);
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 2000);
                  } catch {
                    setCopied(false);
                  }
                }}
                className="border-border hover:bg-muted inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-medium transition"
                aria-label="Copy submitted source code"
              >
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                {copied ? 'Copied' : 'Copy code'}
              </button>

              <button
                type="button"
                onClick={() => setIsCodeFullscreen((current) => !current)}
                className="border-border hover:bg-muted inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-medium transition"
                aria-label={isCodeFullscreen ? 'Exit full screen' : 'View full screen'}
              >
                {isCodeFullscreen ? (
                  <Minimize2 className="size-4" />
                ) : (
                  <Maximize2 className="size-4" />
                )}
                {isCodeFullscreen ? 'Exit full screen' : 'Full screen'}
              </button>
            </div>
          </div>

          <div className={isCodeFullscreen ? 'min-h-0 flex-1' : 'bg-card'}>
            <MonacoEditor
              height={isCodeFullscreen ? '100%' : '520px'}
              language={getMonacoLanguage(submission.language)}
              theme="vs-dark"
              value={submission.sourceCode}
              options={{
                readOnly: true,
                domReadOnly: true,
                minimap: { enabled: false },
                fontSize: 14,
                tabSize: 4,
                automaticLayout: true,
                scrollBeyondLastLine: false,
                lineNumbers: 'on',
                folding: true,
                wordWrap: 'off',
                contextmenu: true,
                padding: { top: 16, bottom: 16 },
              }}
            />
          </div>
        </div>
      </ContentColumn>
    </>
  );
}
