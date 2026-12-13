import { describe, expect, it } from 'vitest';

import type { ExecutionRequest } from '@pundit/contracts/judge';

import { MockExecutionProvider } from './mock-execution.provider';

describe('MockExecutionProvider', () => {
  it('returns an internal error without pretending code was executed', async () => {
    const provider = new MockExecutionProvider();

    const request: ExecutionRequest = {
      language: 'java',
      mode: 'run',
      sourceCode: 'public class Main {}',
      stdin: '',
    };

    const result = await provider.execute(request);

    expect(result).toEqual({
      status: 'internal_error',
      stdout: null,
      stderr: 'Mock execution provider is not configured to execute source code.',
      compileOutput: null,
      executionTimeMs: null,
      memoryUsedKB: null,
    });
  });
});
