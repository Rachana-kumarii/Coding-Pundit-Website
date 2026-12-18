import { ChevronDown } from 'lucide-react';

import { DifficultyBadge } from '@/features/problems';

import type { LessonPracticeProps } from './LessonSection.interface';

export function LessonPractice({ problems }: LessonPracticeProps) {
  return (
    <div className="space-y-3">
      {problems.map((problem) => (
        <details key={problem.title} className="border-border group/problem rounded-2xl border">
          <summary className="flex cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 flex-1 font-medium">{problem.title}</span>
            <DifficultyBadge difficulty={problem.difficulty} />
            <ChevronDown className="text-muted-foreground size-4 shrink-0 transition-transform group-open/problem:rotate-180" />
          </summary>
          <div className="space-y-4 px-4 pb-4 text-sm leading-6">
            <p className="text-muted-foreground">{problem.description}</p>
            <pre className="bg-muted whitespace-pre-wrap rounded-xl p-4 font-mono text-xs leading-6">
              {problem.example}
            </pre>
            <details>
              <summary className="text-primary cursor-pointer font-medium">Show a hint</summary>
              <p className="text-muted-foreground mt-2">{problem.hint}</p>
            </details>
            <details>
              <summary className="text-primary cursor-pointer font-medium">
                Show the solution
              </summary>
              <p className="text-muted-foreground mt-2">{problem.solution}</p>
            </details>
          </div>
        </details>
      ))}
    </div>
  );
}
