'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';

import { Button } from '@pundit/ui';

import {
  describeApiError,
  executeSubmission,
  JUDGE_OUTAGE_MESSAGE,
  runCode,
} from '@/features/problems';

import type { ExecutionResult } from '@pundit/contracts/judge';
import type { SubmissionExecutionResponse } from '@pundit/contracts';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="bg-muted text-muted-foreground flex h-[420px] items-center justify-center rounded-lg text-sm">
      Loading code editor...
    </div>
  ),
});

const JAVA_TEMPLATE = `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Write your solution here

    }
}`;

interface ProblemEditorProps {
  problemId: string;
  timeLimitMs: number;
  memoryLimitKB: number;
}

export function ProblemEditor({ problemId, timeLimitMs, memoryLimitKB }: ProblemEditorProps) {
  const [sourceCode, setSourceCode] = useState(JAVA_TEMPLATE);
  const [stdin, setStdin] = useState('');
  const [result, setResult] = useState<SubmissionExecutionResponse | null>(null);
  const [runResult, setRunResult] = useState<ExecutionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  async function handleRun() {
    setIsExecuting(true);
    setError(null);
    setResult(null);
    setRunResult(null);

    try {
      const response = await runCode({
        language: 'java',
        mode: 'run',
        sourceCode,
        stdin,
      });

      setRunResult(response);
    } catch (err) {
      setError(describeApiError(err, 'Execution failed. Please try again.'));
    } finally {
      setIsExecuting(false);
    }
  }

  async function handleExecute(mode: 'test' | 'submit') {
    setIsExecuting(true);
    setError(null);
    setResult(null);
    setRunResult(null);

    try {
      const response = await executeSubmission({
        language: 'java',
        mode,
        sourceCode,
        problemId,
        stdin: '',
      });

      setResult(response);
    } catch (err) {
      setError(describeApiError(err, 'Execution failed. Please try again.'));
    } finally {
      setIsExecuting(false);
    }
  }

  return (
    <section className="border-border bg-card mt-10 rounded-2xl border p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-foreground text-xl font-semibold">Code Editor</h2>
          <p className="text-muted-foreground mt-1 text-xs">
            Java · Time limit: {timeLimitMs} ms · Memory limit: {memoryLimitKB} KB
          </p>
        </div>

        <span className="bg-muted text-muted-foreground rounded-md px-3 py-1.5 text-xs font-medium">
          Java
        </span>
      </div>

      <div className="border-border overflow-hidden rounded-lg border">
        <MonacoEditor
          height="420px"
          language="java"
          theme="vs-dark"
          value={sourceCode}
          onChange={(value) => setSourceCode(value ?? '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            tabSize: 4,
            automaticLayout: true,
            scrollBeyondLastLine: false,
            padding: { top: 16 },
          }}
        />
      </div>

      <div className="mt-5 space-y-2">
        <label htmlFor="custom-stdin" className="text-foreground text-sm font-medium">
          Custom Input (stdin)
        </label>
        <textarea
          id="custom-stdin"
          value={stdin}
          onChange={(event) => setStdin(event.target.value)}
          placeholder="Enter input for your program..."
          rows={4}
          maxLength={10000}
          className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring w-full resize-y rounded-lg border p-3 font-mono text-sm outline-none focus:ring-2"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <Button
          type="button"
          variant="outline"
          disabled={isExecuting || !sourceCode.trim()}
          onClick={handleRun}
        >
          {isExecuting ? 'Executing...' : 'Run'}
        </Button>

        <Button
          type="button"
          variant="outline"
          disabled={isExecuting || !sourceCode.trim()}
          onClick={() => handleExecute('test')}
        >
          {isExecuting ? 'Executing...' : 'Test'}
        </Button>

        <Button
          type="button"
          disabled={isExecuting || !sourceCode.trim()}
          onClick={() => handleExecute('submit')}
        >
          {isExecuting ? 'Executing...' : 'Submit'}
        </Button>
      </div>

      {error && (
        <div className="bg-destructive/10 text-destructive mt-5 rounded-lg p-4 text-sm">
          {error}
        </div>
      )}

      {runResult && (
        <div className="border-border mt-6 space-y-4 rounded-lg border p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-foreground font-semibold">Run Output</h3>
            <span
              className={
                runResult.status === 'accepted'
                  ? 'text-sm font-semibold text-green-600'
                  : 'text-destructive text-sm font-semibold'
              }
            >
              {runResult.status.replaceAll('_', ' ').toUpperCase()}
            </span>
          </div>

          {runResult.status === 'internal_error' && (
            <p className="text-muted-foreground text-sm">{JUDGE_OUTAGE_MESSAGE}</p>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Metric
              label="Execution"
              value={runResult.executionTimeMs === null ? '—' : `${runResult.executionTimeMs} ms`}
            />
            <Metric
              label="Memory"
              value={runResult.memoryUsedKB === null ? '—' : `${runResult.memoryUsedKB} KB`}
            />
          </div>

          <OutputBlock label="Output" value={runResult.stdout} />
          <OutputBlock label="Error" value={runResult.stderr} />
          <OutputBlock label="Compilation" value={runResult.compileOutput} />
        </div>
      )}

      {result && (
        <div className="border-border mt-6 space-y-4 rounded-lg border p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-foreground font-semibold">Execution Result</h3>
            <span
              className={
                result.status === 'accepted'
                  ? 'text-sm font-semibold text-green-600'
                  : 'text-destructive text-sm font-semibold'
              }
            >
              {result.status.replaceAll('_', ' ').toUpperCase()}
            </span>
          </div>

          {result.status === 'internal_error' && (
            <p className="text-muted-foreground text-sm">{JUDGE_OUTAGE_MESSAGE}</p>
          )}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Metric label="Passed" value={`${result.passedTestCases}/${result.totalTestCases}`} />
            <Metric label="Points" value={`${result.pointsEarned}/${result.totalPoints}`} />
            <Metric label="Execution" value={`${result.executionTimeMs} ms`} />
            <Metric label="Memory" value={`${result.memoryUsedKB} KB`} />
          </div>

          <div className="space-y-3">
            {result.results.map((item, index) => (
              <div key={`${item.testCaseOrder}-${index}`} className="bg-muted rounded-lg p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-foreground text-sm font-medium">
                    Test case {item.testCaseOrder + 1}
                    {item.isHidden ? ' (Hidden)' : ''}
                  </span>
                  <span className="text-muted-foreground text-xs font-semibold">
                    {item.status.replaceAll('_', ' ').toUpperCase()}
                  </span>
                </div>

                {(item.compileOutput ||
                  (!item.isHidden && (item.stderr || item.stdout !== null))) && (
                  <pre className="text-muted-foreground mt-3 overflow-x-auto whitespace-pre-wrap text-xs">
                    {item.compileOutput || item.stderr || item.stdout || 'No output'}
                  </pre>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function OutputBlock({ label, value }: { label: string; value: string | null }) {
  if (value === null) return null;

  return (
    <div className="space-y-2">
      <p className="text-foreground text-sm font-medium">{label}</p>
      <pre className="bg-muted text-muted-foreground min-h-10 overflow-x-auto whitespace-pre-wrap rounded-lg p-3 text-xs">
        {value || 'No output'}
      </pre>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-muted rounded-lg p-3">
      <p className="text-muted-foreground text-xs">{label}</p>
      <p className="text-foreground mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}
