'use client';

import { useState } from 'react';
import { CheckCircle2, ChevronDown, Lightbulb } from 'lucide-react';

type Difficulty = 'Easy' | 'Medium' | 'Hard';

const problems: {
  id: number;
  title: string;
  difficulty: Difficulty;
  topic: string;
  description: string;
  example: string;
  hint: string;
  solution: string;
}[] = [
  {
    id: 1,
    title: 'Find the Largest Element',
    difficulty: 'Easy',
    topic: 'Arrays',
    description: 'Given an array of integers, find and return the largest element.',
    example: 'Input: [10, 25, 8, 40, 15]\nOutput: 40',
    hint: 'Assume the first element is the largest, then compare every element.',
    solution:
      'Initialize max with the first element. Traverse the array and update max whenever a larger element is found.',
  },
  {
    id: 2,
    title: 'Reverse an Array',
    difficulty: 'Easy',
    topic: 'Arrays',
    description: 'Given an array, reverse its elements without using another array.',
    example: 'Input: [1, 2, 3, 4, 5]\nOutput: [5, 4, 3, 2, 1]',
    hint: 'Use two pointers: one at the beginning and one at the end.',
    solution:
      'Swap the elements at both pointers, move the left pointer forward and the right pointer backward until they meet.',
  },
  {
    id: 3,
    title: 'Two Sum',
    difficulty: 'Medium',
    topic: 'Arrays',
    description:
      'Given an array and a target, return the indices of two numbers whose sum equals the target.',
    example: 'Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]',
    hint: 'For each number, think about the value needed to reach the target.',
    solution:
      'Use a HashMap to store previously visited numbers and their indices. For each number, check whether target minus that number is already stored.',
  },
  {
    id: 4,
    title: 'Maximum Subarray Sum',
    difficulty: 'Medium',
    topic: 'Arrays',
    description: 'Find the maximum sum of a contiguous subarray.',
    example: 'Input: [-2, 1, -3, 4, -1, 2, 1]\nOutput: 6',
    hint: 'Consider Kadane’s algorithm. Decide whether to extend the current subarray or start a new one.',
    solution:
      'Maintain currentSum and maxSum. At each element, update currentSum to the maximum of the current element or currentSum plus the current element. Update maxSum.',
  },
  {
    id: 5,
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    topic: 'Arrays',
    description:
      'Given an array representing elevation heights, calculate how much rainwater can be trapped.',
    example: 'Input: [0, 1, 0, 2, 1, 0, 1, 3]\nOutput: 5',
    hint: 'Think about the maximum height to the left and right of each position.',
    solution:
      'Use two pointers with leftMax and rightMax. Process the side with the smaller height and accumulate the difference between its maximum boundary and current height.',
  },
  {
    id: 6,
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Hard',
    topic: 'Strings',
    description: 'Find the length of the longest substring that contains no repeated characters.',
    example: 'Input: "abcabcbb"\nOutput: 3',
    hint: 'Use a sliding window and track the last position of each character.',
    solution:
      'Maintain a window with two pointers. When a repeated character appears inside the current window, move the left pointer past its previous occurrence.',
  },
];

export function PracticeSection() {
  const [filter, setFilter] = useState<'All' | Difficulty>('All');
  const [expanded, setExpanded] = useState<number | null>(null);
  const [completed, setCompleted] = useState<number[]>([]);

  const filteredProblems = problems.filter(
    (problem) => filter === 'All' || problem.difficulty === filter,
  );

  const difficultyStyles: Record<Difficulty, string> = {
    Easy: 'text-green-600 bg-green-500/10',
    Medium: 'text-yellow-600 bg-yellow-500/10',
    Hard: 'text-red-600 bg-red-500/10',
  };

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
                className={`rounded-full px-3 py-1 text-xs font-semibold ${difficultyStyles[problem.difficulty]}`}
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
