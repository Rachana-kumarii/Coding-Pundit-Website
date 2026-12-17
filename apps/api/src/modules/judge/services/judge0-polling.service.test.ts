import { describe, expect, it, vi } from 'vitest';

import type { Judge0Config } from '../interfaces';
import type { Judge0Client, Judge0SubmissionResponse } from '../providers/judge0/judge0.client';

import { Judge0PollingService } from './judge0-polling.service';

function createResult(statusId: number): Judge0SubmissionResponse {
  return {
    stdout: 'Hello',
    stderr: null,
    compile_output: null,
    message: null,
    time: '0.01',
    memory: 1024,
    status: { id: statusId, description: 'Test status' },
  };
}

describe('Judge0PollingService', () => {
  it('returns immediately when execution is complete', async () => {
    const client = {
      getSubmission: vi.fn().mockResolvedValue(createResult(3)),
    } as unknown as Judge0Client;

    const service = new Judge0PollingService(client, {
      pollingIntervalMs: 1,
      pollingTimeoutMs: 1000,
    });

    const result = await service.waitForResult('token-123');

    expect(result.status.id).toBe(3);
    expect(client.getSubmission).toHaveBeenCalledTimes(1);
  });

  it('polls again while execution is queued', async () => {
    const client = {
      getSubmission: vi
        .fn()
        .mockResolvedValueOnce(createResult(1))
        .mockResolvedValueOnce(createResult(3)),
    } as unknown as Judge0Client;

    const service = new Judge0PollingService(client, {
      pollingIntervalMs: 1,
      pollingTimeoutMs: 1000,
    });

    const result = await service.waitForResult('token-123');

    expect(result.status.id).toBe(3);
    expect(client.getSubmission).toHaveBeenCalledTimes(2);
  });

  it('throws when polling times out', async () => {
    const client = {
      getSubmission: vi.fn(),
    } as unknown as Judge0Client;

    const config: Pick<Judge0Config, 'pollingIntervalMs' | 'pollingTimeoutMs'> = {
      pollingIntervalMs: 10,
      pollingTimeoutMs: 0,
    };

    const service = new Judge0PollingService(client, config);

    await expect(service.waitForResult('token-123')).rejects.toThrow(
      'Judge0 execution polling timed out',
    );
    expect(client.getSubmission).not.toHaveBeenCalled();
  });
});
