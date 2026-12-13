import { DEFAULT_MEMORY_LIMIT_KB, DEFAULT_TIME_LIMIT_MS } from '@pundit/contracts/judge';

import type { Env } from '@/config';

import type { ExecutionProvider } from '../interfaces';
import { Judge0ExecutionProvider } from './judge0/judge0-execution.provider';
import { MockExecutionProvider } from './mock-execution.provider';

export function createExecutionProvider(config: Env): ExecutionProvider {
  if (config.CODE_EXECUTION_PROVIDER === 'mock') {
    return new MockExecutionProvider();
  }

  if (!config.JUDGE0_BASE_URL || !config.JUDGE0_JAVA_LANGUAGE_ID) {
    throw new Error('Judge0 provider requires JUDGE0_BASE_URL and JUDGE0_JAVA_LANGUAGE_ID.');
  }

  return new Judge0ExecutionProvider({
    baseUrl: config.JUDGE0_BASE_URL,
    javaLanguageId: config.JUDGE0_JAVA_LANGUAGE_ID,
    ...(config.JUDGE0_API_KEY ? { apiKey: config.JUDGE0_API_KEY } : {}),
    timeLimitSeconds: DEFAULT_TIME_LIMIT_MS / 1000,
    memoryLimitKB: DEFAULT_MEMORY_LIMIT_KB,
    pollingIntervalMs: 1000,
    pollingTimeoutMs: 10000,
  });
}
