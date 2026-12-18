'use client';

import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';

import { runCode } from '@/features/problems';

import type { ExecutionResult } from '@pundit/contracts/judge';

import type { LearnCodeEditorProps } from './LessonSection.interface';
import { useNearViewport } from './use-near-viewport';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => <EditorPlaceholder />,
});

function EditorPlaceholder() {
  return (
    <div className="bg-muted text-muted-foreground flex h-[420px] items-center justify-center text-sm">
      Loading code editor...
    </div>
  );
}

export function LearnCodeEditor({ starterCode }: LearnCodeEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const isNear = useNearViewport(editorRef);
  const [sourceCode, setSourceCode] = useState(starterCode);
  const [stdin, setStdin] = useState('');
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  async function handleRun() {
    setIsRunning(true);
    setError(null);
    setResult(null);

    try {
      const response = await runCode({
        language: 'java',
        mode: 'run',
        sourceCode,
        stdin,
      });

      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Code execution failed. Please try again.');
    } finally {
      setIsRunning(false);
    }
  }

  function handleReset() {
    setSourceCode(starterCode);
    setStdin('');
    setResult(null);
    setError(null);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Try it yourself</h2>
          <p className="text-muted-foreground mt-1 text-sm">
            The code is ready. Press run, then change something and run it again.
          </p>
        </div>

        <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium">
          Java
        </span>
      </div>

      <div ref={editorRef} className="border-border overflow-hidden rounded-xl border">
        <div className="border-border bg-muted flex items-center justify-between border-b px-4 py-3">
          <span className="text-sm font-medium">Code Editor</span>
          <button
            type="button"
            onClick={handleReset}
            className="text-muted-foreground hover:text-foreground text-sm"
          >
            Reset
          </button>
        </div>

        {isNear ? (
          <MonacoEditor
            height="420px"
            language="java"
            theme="vs-dark"
            value={sourceCode}
            onChange={(value) => setSourceCode(value ?? '')}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              automaticLayout: true,
              scrollBeyondLastLine: false,
              padding: { top: 16 },
              tabSize: 4,
            }}
          />
        ) : (
          <EditorPlaceholder />
        )}
      </div>

      <details>
        <summary className="text-muted-foreground hover:text-foreground cursor-pointer text-sm">
          My program needs input
        </summary>
        <textarea
          value={stdin}
          onChange={(event) => setStdin(event.target.value)}
          placeholder="Type the input here"
          aria-label="Program input"
          rows={3}
          maxLength={10000}
          className="border-border bg-background focus:border-primary mt-3 w-full resize-y rounded-xl border p-3 font-mono text-sm outline-none"
        />
      </details>

      <button
        type="button"
        onClick={handleRun}
        disabled={isRunning || !sourceCode.trim()}
        className="bg-primary text-primary-foreground rounded-lg px-6 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isRunning ? 'Running...' : 'Run code'}
      </button>

      <div className="border-border bg-background space-y-3 rounded-xl border p-4">
        <h3 className="font-semibold">Execution Result</h3>

        {isRunning && (
          <p className="text-muted-foreground text-sm">Executing your Java program...</p>
        )}

        {error && (
          <div className="bg-destructive/10 text-destructive rounded-lg p-3 text-sm">{error}</div>
        )}

        {result && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="font-medium">Status:</span>
              <span className="bg-muted rounded-md px-2 py-1">
                {result.status.replaceAll('_', ' ').toUpperCase()}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="bg-muted rounded-lg p-3">
                <p className="text-muted-foreground text-xs">Execution Time</p>
                <p className="mt-1 font-semibold">
                  {result.executionTimeMs ?? 'N/A'}
                  {result.executionTimeMs !== null ? ' ms' : ''}
                </p>
              </div>

              <div className="bg-muted rounded-lg p-3">
                <p className="text-muted-foreground text-xs">Memory Used</p>
                <p className="mt-1 font-semibold">
                  {result.memoryUsedKB ?? 'N/A'}
                  {result.memoryUsedKB !== null ? ' KB' : ''}
                </p>
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium">Output</p>
              <pre className="bg-muted min-h-16 overflow-x-auto whitespace-pre-wrap rounded-lg p-3 font-mono text-sm">
                {result.stdout || 'No output produced.'}
              </pre>
            </div>

            {result.compileOutput && (
              <div>
                <p className="text-destructive mb-2 text-sm font-medium">Compilation Output</p>
                <pre className="bg-destructive/10 overflow-x-auto whitespace-pre-wrap rounded-lg p-3 font-mono text-sm">
                  {result.compileOutput}
                </pre>
              </div>
            )}

            {result.stderr && (
              <div>
                <p className="text-destructive mb-2 text-sm font-medium">Runtime Error</p>
                <pre className="bg-destructive/10 overflow-x-auto whitespace-pre-wrap rounded-lg p-3 font-mono text-sm">
                  {result.stderr}
                </pre>
              </div>
            )}
          </div>
        )}

        {!result && !error && !isRunning && (
          <p className="text-muted-foreground text-sm">
            Your program output will appear here after execution.
          </p>
        )}
      </div>
    </div>
  );
}
