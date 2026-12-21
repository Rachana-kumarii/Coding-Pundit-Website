import { DifficultyBadge } from '@/features/problems';

import type { ProblemStatementSectionProps } from './ProblemStatementSection.interface';

export function ProblemStatementSection({ problem }: ProblemStatementSectionProps) {
  return (
    <article className="border-border bg-card min-w-0 rounded-2xl border p-5 sm:p-7 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <DifficultyBadge difficulty={problem.difficulty} />
        {problem.tags.map(({ tag }) => (
          <span
            key={tag.id}
            className="bg-muted text-muted-foreground rounded-md px-2.5 py-1 text-xs"
          >
            {tag.name}
          </span>
        ))}
      </div>

      <h1 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
        {problem.title}
      </h1>

      <section className="mt-8">
        <h2 className="text-foreground text-lg font-semibold">Problem description</h2>
        <p className="text-muted-foreground mt-3 whitespace-pre-wrap text-sm leading-7">
          {problem.description}
        </p>
      </section>

      {problem.constraints && (
        <section className="mt-8">
          <h2 className="text-foreground text-lg font-semibold">Constraints</h2>
          <p className="text-muted-foreground mt-3 whitespace-pre-wrap text-sm leading-7">
            {problem.constraints}
          </p>
        </section>
      )}

      {problem.examples.length > 0 && (
        <section className="mt-8">
          <h2 className="text-foreground text-lg font-semibold">Examples</h2>
          <div className="mt-4 space-y-4">
            {problem.examples.map((example, index) => (
              <div key={example.id} className="border-border bg-background rounded-xl border p-4">
                <h3 className="text-foreground text-sm font-semibold">Example {index + 1}</h3>
                <div className="mt-3 space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Input</p>
                    <pre className="bg-muted overflow-x-auto rounded-lg p-3">{example.input}</pre>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Output</p>
                    <pre className="bg-muted overflow-x-auto rounded-lg p-3">{example.output}</pre>
                  </div>
                  {example.explanation && (
                    <div>
                      <p className="text-muted-foreground mb-1">Explanation</p>
                      <p className="text-muted-foreground leading-6">{example.explanation}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
