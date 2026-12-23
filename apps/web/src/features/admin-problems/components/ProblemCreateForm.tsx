'use client';

import { useState } from 'react';

import { createProblem, describeApiError } from '@/features/problems';

import { PROBLEM_FIELD_LABELS } from '../constants/problem-form.constants';

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

interface ProblemCreateFormProps {
  onCreated: () => void;
  onCancel: () => void;
}

export function ProblemCreateForm({ onCreated, onCancel }: ProblemCreateFormProps) {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [constraints, setConstraints] = useState('');
  const [difficulty, setDifficulty] = useState<'EASY' | 'MEDIUM' | 'HARD'>('EASY');
  const [timeLimitMs, setTimeLimitMs] = useState('2000');
  const [memoryLimitKB, setMemoryLimitKB] = useState('128000');
  const [testInput, setTestInput] = useState('');
  const [expectedOutput, setExpectedOutput] = useState('');
  const [tags, setTags] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function handleTitleChange(value: string) {
    setTitle(value);
    if (slug === toSlug(title)) setSlug(toSlug(value));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError('');

    try {
      await createProblem({
        title,
        slug,
        description,
        constraints: constraints || undefined,
        difficulty,
        timeLimitMs: Number(timeLimitMs),
        memoryLimitKB: Number(memoryLimitKB),
        examples: [],
        testCases: [
          {
            input: testInput,
            expectedOutput,
            isHidden: true,
            points: 1,
            order: 0,
          },
        ],
        tags: tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
      });

      onCreated();
    } catch (createError) {
      setError(
        describeApiError(
          createError,
          'Failed to create problem. Check your connection and try again.',
          PROBLEM_FIELD_LABELS,
        ),
      );
    } finally {
      setSaving(false);
    }
  }

  const fieldClass =
    'w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary';

  return (
    <form onSubmit={handleSubmit} className="border-border bg-card space-y-5 rounded-xl border p-6">
      <div>
        <h2 className="text-xl font-semibold">Create Problem</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Add problem details and at least one test case.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Title
          <input
            required
            minLength={3}
            maxLength={150}
            value={title}
            onChange={(event) => handleTitleChange(event.target.value)}
            className={fieldClass}
            placeholder="Two Sum"
          />
        </label>

        <label className="space-y-2 text-sm font-medium">
          Slug
          <input
            required
            minLength={3}
            maxLength={180}
            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            className={fieldClass}
            placeholder="two-sum"
          />
        </label>
      </div>

      <label className="block space-y-2 text-sm font-medium">
        Description
        <textarea
          required
          maxLength={50000}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className={fieldClass}
          rows={5}
          placeholder="Describe the problem..."
        />
      </label>

      <label className="block space-y-2 text-sm font-medium">
        Constraints
        <textarea
          maxLength={10000}
          value={constraints}
          onChange={(event) => setConstraints(event.target.value)}
          className={fieldClass}
          rows={3}
          placeholder="1 <= n <= 10^5"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="space-y-2 text-sm font-medium">
          Difficulty
          <select
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value as typeof difficulty)}
            className={fieldClass}
          >
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>
        </label>

        <label className="space-y-2 text-sm font-medium">
          Time Limit (ms)
          <input
            required
            type="number"
            min="1"
            max="60000"
            value={timeLimitMs}
            onChange={(event) => setTimeLimitMs(event.target.value)}
            className={fieldClass}
          />
        </label>

        <label className="space-y-2 text-sm font-medium">
          Memory Limit (KB)
          <input
            required
            type="number"
            min="1"
            max="1048576"
            value={memoryLimitKB}
            onChange={(event) => setMemoryLimitKB(event.target.value)}
            className={fieldClass}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Test Case Input
          <textarea
            required
            maxLength={10000}
            value={testInput}
            onChange={(event) => setTestInput(event.target.value)}
            className={fieldClass}
            rows={4}
            placeholder="2 7 9"
          />
        </label>

        <label className="space-y-2 text-sm font-medium">
          Expected Output
          <textarea
            required
            maxLength={10000}
            value={expectedOutput}
            onChange={(event) => setExpectedOutput(event.target.value)}
            className={fieldClass}
            rows={4}
            placeholder="0 1"
          />
        </label>
      </div>

      <label className="block space-y-2 text-sm font-medium">
        Tags
        <input
          value={tags}
          onChange={(event) => setTags(event.target.value)}
          className={fieldClass}
          placeholder="array, hash-table, two-pointers"
        />
        <span className="text-muted-foreground text-xs font-normal">
          Separate tags with commas.
        </span>
      </label>

      {error && (
        <p className="bg-destructive/10 text-destructive rounded-lg p-3 text-sm">{error}</p>
      )}

      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="border-border rounded-lg border px-4 py-2 text-sm"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="bg-primary text-primary-foreground rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50"
        >
          {saving ? 'Creating...' : 'Create Problem'}
        </button>
      </div>
    </form>
  );
}
