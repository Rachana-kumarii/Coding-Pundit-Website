import { describe, expect, it } from 'vitest';

import { createProblemSchema, problemListQuerySchema, updateProblemSchema } from './problem.schema';

describe('createProblemSchema', () => {
  const valid = {
    title: 'Two Sum',
    slug: 'two-sum',
    description: 'Find two numbers whose sum equals the target.',
    testCases: [{ input: '2 7 9', expectedOutput: '0 1' }],
  };

  it('accepts a valid problem with default values', () => {
    const result = createProblemSchema.safeParse(valid);

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.difficulty).toBe('EASY');
      expect(result.data.examples).toEqual([]);
      expect(result.data.testCases[0]?.isHidden).toBe(true);
    }
  });

  it('rejects an invalid slug', () => {
    expect(createProblemSchema.safeParse({ ...valid, slug: 'Two Sum' }).success).toBe(false);
  });

  it('rejects a problem without test cases', () => {
    expect(createProblemSchema.safeParse({ ...valid, testCases: [] }).success).toBe(false);
  });

  it('rejects an invalid difficulty', () => {
    expect(createProblemSchema.safeParse({ ...valid, difficulty: 'EXTREME' }).success).toBe(false);
  });
});

describe('updateProblemSchema', () => {
  it('rejects an empty update', () => {
    expect(updateProblemSchema.safeParse({}).success).toBe(false);
  });

  it('accepts a status-only update', () => {
    expect(updateProblemSchema.safeParse({ status: 'PUBLISHED' }).success).toBe(true);
  });
});

describe('problemListQuerySchema', () => {
  it('applies pagination defaults', () => {
    const result = problemListQuerySchema.safeParse({});

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.page).toBe(1);
    }
  });

  it('rejects an invalid difficulty filter', () => {
    expect(problemListQuerySchema.safeParse({ difficulty: 'EXTREME' }).success).toBe(false);
  });
});
