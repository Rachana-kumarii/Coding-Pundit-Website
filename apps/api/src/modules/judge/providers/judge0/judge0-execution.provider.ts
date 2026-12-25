import type { ExecutionOptions, ExecutionProvider, Judge0Config } from '../../interfaces';
import type { ExecutionRequest, ExecutionResult } from '@pundit/contracts/judge';

import { Judge0PollingService } from '../../services/judge0-polling.service';
import { Judge0Client } from './judge0.client';
import { mapJudge0Status } from './judge0.status';

export class Judge0ExecutionProvider implements ExecutionProvider {
  private readonly client: Judge0Client;
  private readonly polling: Judge0PollingService;

  constructor(private readonly config: Judge0Config) {
    this.client = new Judge0Client(config);
    this.polling = new Judge0PollingService(this.client, config);
  }

  async execute(request: ExecutionRequest, options?: ExecutionOptions): Promise<ExecutionResult> {
    if (request.mode !== 'run') {
      return this.failure('Only run mode is currently supported by Judge0.');
    }

    try {
      const token = await this.client.createSubmission(request.sourceCode, request.stdin, {
        ...(options?.timeLimitMs !== undefined ? { timeLimitMs: options?.timeLimitMs } : {}),
        ...(options?.memoryLimitKB !== undefined ? { memoryLimitKB: options?.memoryLimitKB } : {}),
      });

      const result = await this.polling.waitForResult(token, options?.timeLimitMs);

      return {
        status: mapJudge0Status(result.status.id),
        stdout: result.stdout,
        stderr: result.stderr ?? result.message,
        compileOutput: result.compile_output,
        executionTimeMs: result.time === null ? null : Math.round(Number(result.time) * 1000),
        memoryUsedKB: result.memory,
      };
    } catch (error) {
      return this.failure(error instanceof Error ? error.message : 'Unknown Judge0 error');
    }
  }

  private failure(message: string): ExecutionResult {
    return {
      status: 'internal_error',
      stdout: null,
      stderr: message,
      compileOutput: null,
      executionTimeMs: null,
      memoryUsedKB: null,
    };
  }
}
