import { describe, expect, it } from 'vitest';

import type { Env } from '@/config';

import { createExecutionProvider } from '../providers/execution-provider.factory';
import { Judge0ExecutionProvider } from '../providers/judge0/judge0-execution.provider';
import { MockExecutionProvider } from '../providers/mock-execution.provider';

function createConfig(overrides: Partial<Env> = {}): Env {
  return {
    NODE_ENV: 'test',
    PORT: 4000,
    HOST: '127.0.0.1',
    LOG_LEVEL: 'silent',
    DATABASE_URL: 'postgresql://test:test@localhost:5432/test',
    CODE_EXECUTION_PROVIDER: 'mock',
    SESSION_SECRET: 'a'.repeat(32),
    EMAIL_FROM_NAME: 'Coding Pundit',
    EMAIL_FROM_ADDRESS: 'nitin.raghvan@gmail.com',
    WEB_APP_URL: 'http://localhost:3000',
    CORS_ORIGINS: ['http://localhost:3000'],
    ...overrides,
  };
}

describe('createExecutionProvider', () => {
  it('creates the mock provider by default', () => {
    const provider = createExecutionProvider(createConfig());

    expect(provider).toBeInstanceOf(MockExecutionProvider);
  });

  it('creates the Judge0 provider when configured', () => {
    const provider = createExecutionProvider(
      createConfig({
        CODE_EXECUTION_PROVIDER: 'judge0',
        JUDGE0_BASE_URL: 'http://localhost:2358',
        JUDGE0_JAVA_LANGUAGE_ID: 62,
      }),
    );

    expect(provider).toBeInstanceOf(Judge0ExecutionProvider);
  });

  it('throws when Judge0 configuration is missing', () => {
    expect(() =>
      createExecutionProvider(createConfig({ CODE_EXECUTION_PROVIDER: 'judge0' })),
    ).toThrow('Judge0 provider requires JUDGE0_BASE_URL and JUDGE0_JAVA_LANGUAGE_ID.');
  });
});
