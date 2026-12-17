import type { ExecutionRequest, ExecutionResult } from '@pundit/contracts/judge';

export interface ExecutionOptions {
  timeLimitMs?: number;
  memoryLimitKB?: number;
}

export interface ExecutionProvider {
  execute(request: ExecutionRequest, options?: ExecutionOptions): Promise<ExecutionResult>;
}
