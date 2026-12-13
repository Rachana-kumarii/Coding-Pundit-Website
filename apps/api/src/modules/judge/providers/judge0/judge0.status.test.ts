import { describe, expect, it } from 'vitest';

import { mapJudge0Status } from './judge0.status';

describe('mapJudge0Status', () => {
  it.each([
    [1, 'queued'],
    [2, 'processing'],
    [3, 'accepted'],
    [4, 'wrong_answer'],
    [5, 'time_limit_exceeded'],
    [6, 'compilation_error'],
    [7, 'runtime_error'],
    [8, 'runtime_error'],
    [9, 'runtime_error'],
    [10, 'runtime_error'],
    [11, 'runtime_error'],
    [12, 'runtime_error'],
    [13, 'internal_error'],
    [14, 'internal_error'],
    [99, 'internal_error'],
  ] as const)('maps Judge0 status %i correctly', (id, expected) => {
    expect(mapJudge0Status(id)).toBe(expected);
  });
});
