import { afterEach, describe, expect, it, vi } from 'vitest';

import type { Judge0Config } from '../../interfaces';

import { Judge0Client } from './judge0.client';

const config: Judge0Config = {
  baseUrl: 'http://localhost:2358/',
  apiKey: 'test-api-key',
  javaLanguageId: 62,
  timeLimitSeconds: 2,
  memoryLimitKB: 128000,
  pollingIntervalMs: 1000,
  pollingTimeoutMs: 10000,
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Judge0Client', () => {
  it('creates a submission and returns its token', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ token: 'submission-123' }), {
        status: 201,
      }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const client = new Judge0Client(config);
    const token = await client.createSubmission('public class Main {}', 'hello');

    expect(token).toBe('submission-123');
    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:2358/submissions/?base64_encoded=false&wait=false',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
          'X-Auth-Token': 'test-api-key',
        }),
      }),
    );

    const requestOptions = fetchMock.mock.calls[0]?.[1];
    expect(JSON.parse(requestOptions.body as string)).toEqual({
      source_code: 'public class Main {}',
      language_id: 62,
      stdin: 'hello',
      cpu_time_limit: 2,
      memory_limit: 128000,
    });
  });

  it('uses custom execution limits when provided', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ token: 'submission-456' }), { status: 201 }),
      );
    vi.stubGlobal('fetch', fetchMock);

    const client = new Judge0Client(config);
    await client.createSubmission('public class Main {}', '', {
      timeLimitMs: 5000,
      memoryLimitKB: 256000,
    });

    const requestOptions = fetchMock.mock.calls[0]?.[1];
    expect(JSON.parse(requestOptions.body as string)).toMatchObject({
      cpu_time_limit: 5,
      memory_limit: 256000,
    });
  });

  it('throws when submission creation fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 500 })));

    const client = new Judge0Client(config);

    await expect(client.createSubmission('code', '')).rejects.toThrow(
      'Judge0 submission failed with HTTP 500',
    );
  });

  it('throws when Judge0 does not return a token', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(JSON.stringify({}), { status: 201 })),
    );

    const client = new Judge0Client(config);

    await expect(client.createSubmission('code', '')).rejects.toThrow(
      'Judge0 did not return a submission token',
    );
  });

  it('fetches a submission result', async () => {
    const result = {
      stdout: 'Hello',
      stderr: null,
      compile_output: null,
      message: null,
      time: '0.01',
      memory: 1024,
      status: { id: 3, description: 'Accepted' },
    };

    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify(result), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const client = new Judge0Client(config);
    const response = await client.getSubmission('token-123');

    expect(response).toEqual(result);
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/submissions/token-123?'),
      expect.objectContaining({ method: 'GET' }),
    );
  });

  it('encodes special characters in submission tokens', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          stdout: null,
          stderr: null,
          compile_output: null,
          message: null,
          time: null,
          memory: null,
          status: { id: 1, description: 'In Queue' },
        }),
        { status: 200 },
      ),
    );
    vi.stubGlobal('fetch', fetchMock);

    const client = new Judge0Client(config);
    await client.getSubmission('token/with spaces');

    expect(fetchMock.mock.calls[0]?.[0]).toContain('/submissions/token%2Fwith%20spaces?');
  });

  it('throws when fetching a result fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 404 })));

    const client = new Judge0Client(config);

    await expect(client.getSubmission('unknown-token')).rejects.toThrow(
      'Judge0 result request failed with HTTP 404',
    );
  });
});
