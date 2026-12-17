import type { ExecutionRequest, ExecutionResult } from '@pundit/contracts/judge';

import type { ExecutionProvider } from '../interfaces/execution-provider.interface';

export class MockExecutionProvider implements ExecutionProvider {
  async execute(_request: ExecutionRequest): Promise<ExecutionResult> {
    return {
      status: 'internal_error',
      stdout: null,
      stderr: 'Mock execution provider is not configured to execute source code.',
      compileOutput: null,
      executionTimeMs: null,
      memoryUsedKB: null,
    };
  }
}
