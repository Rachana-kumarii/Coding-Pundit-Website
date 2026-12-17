import { describe, expect, it } from 'vitest';

import { executionRequestSchema } from './judge.schema';

const base = {
  language: 'java',
  sourceCode: 'public class Main {}',
};

describe('executionRequestSchema', () => {
  it('allows run mode without a problem ID', () => {
    expect(executionRequestSchema.safeParse({ ...base, mode: 'run' }).success).toBe(true);
  });

  it('requires a problem ID for test mode', () => {
    expect(executionRequestSchema.safeParse({ ...base, mode: 'test' }).success).toBe(false);
  });

  it('allows submit mode with a problem ID', () => {
    expect(
      executionRequestSchema.safeParse({
        ...base,
        mode: 'submit',
        problemId: '550e8400-e29b-41d4-a716-446655440000',
      }).success,
    ).toBe(true);
  });
});
