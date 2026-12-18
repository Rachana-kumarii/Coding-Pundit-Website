'use client';

import { useState } from 'react';
import { CheckCircle2, ChevronDown, Lightbulb } from 'lucide-react';

import { DIFFICULTY_STYLES, PRACTICE_PROBLEMS } from './DsaIntroductionSection.constants';
import type { PracticeDifficulty } from './DsaIntroductionSection.interface';

export function PracticeProblems() {
  const [filter, setFilter] = useState<'All' | PracticeDifficulty>('All');
  const [expanded, setExpanded] = useState<number | null>(null);
  const [completed, setCompleted] = useState<number[]>([]);

  const filteredProblems = PRACTICE_PROBLEMS.filter(
    (problem) => filter === 'All' || problem.difficulty === filter,
  );

  return (
    <section className="space-y-6">
      <div>
        <p className="text-primary font-mono text-xs uppercase tracking-[0.2em]">Practice Zone</p>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Test Your Problem-Solving Skills</h2>
        <p className="text-muted-foreground mt-2 text-sm leading-6">
          Solve coding problems, explore hints and understand the approach behind each solution.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['All', 'Easy', 'Medium', 'Hard'] as const).map((level) => (
          <button
            key={level}
            onClick={() => {
              setFilter(level);
              setExpanded(null);
            }}
            className={`rounded-lg border px-4 py-2 text-sm font-medium ${
              filter === level
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border hover:bg-muted'
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      <div className="text-muted-foreground flex items-center justify-between text-sm">
        <span>{filteredProblems.length} problems available</span>
        <span>{completed.length} completed</span>
      </div>

      <div className="space-y-4">
        {filteredProblems.map((problem) => (
          <article key={problem.id} className="border-border bg-card rounded-xl border p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-muted-foreground text-xs">{problem.topic}</p>
                <h3 className="mt-1 text-lg font-semibold">{problem.title}</h3>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${DIFFICULTY_STYLES[problem.difficulty]}`}
              >
                {problem.difficulty}
              </span>
            </div>

            <p className="text-muted-foreground mt-3 text-sm leading-6">{problem.description}</p>

            <div className="bg-muted mt-4 rounded-lg p-4">
              <p className="text-muted-foreground mb-2 text-xs font-semibold uppercase tracking-wide">
                Example
              </p>
              <pre className="whitespace-pre-wrap text-sm leading-6">{problem.example}</pre>
            </div>

            <button
              onClick={() => setExpanded(expanded === problem.id ? null : problem.id)}
              className="text-primary mt-4 inline-flex items-center gap-2 text-sm font-semibold"
            >
              {expanded === problem.id ? 'Hide solution guide' : 'View hints and solution'}
              <ChevronDown
                className={`size-4 transition-transform ${
                  expanded === problem.id ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expanded === problem.id && (
              <div className="border-border mt-4 space-y-4 rounded-lg border p-4">
                <div>
                  <h4 className="flex items-center gap-2 font-semibold">
                    <Lightbulb className="text-primary size-4" />
                    Hint
                  </h4>
                  <p className="text-muted-foreground mt-2 text-sm leading-6">{problem.hint}</p>
                </div>

                <div>
                  <h4 className="font-semibold">Solution Approach</h4>
                  <p className="text-muted-foreground mt-2 text-sm leading-6">{problem.solution}</p>
                </div>
              </div>
            )}

            <div className="border-border mt-5 border-t pt-4">
              <button
                onClick={() =>
                  setCompleted((previous) =>
                    previous.includes(problem.id)
                      ? previous.filter((id) => id !== problem.id)
                      : [...previous, problem.id],
                  )
                }
                className="text-primary inline-flex items-center gap-2 text-sm font-medium"
              >
                <CheckCircle2 className="size-4" />
                {completed.includes(problem.id)
                  ? 'Completed — mark incomplete'
                  : 'Mark as completed'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
