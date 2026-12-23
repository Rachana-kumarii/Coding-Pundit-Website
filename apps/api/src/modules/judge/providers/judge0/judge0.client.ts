import { JUDGE0_REQUEST_TIMEOUT_MS } from '../../constants';
import type { Judge0Config } from '../../interfaces';

interface Judge0CreateSubmissionResponse {
  token: string;
}

export interface Judge0SubmissionResponse {
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  message: string | null;
  time: string | null;
  memory: number | null;
  status: {
    id: number;
    description: string;
  };
}

export class Judge0Client {
  constructor(private readonly config: Judge0Config) {}

  private get headers(): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      ...(this.config.apiKey ? { 'X-Auth-Token': this.config.apiKey } : {}),
    };
  }

  async createSubmission(
    sourceCode: string,
    stdin: string,
    limits?: { timeLimitMs?: number; memoryLimitKB?: number },
  ): Promise<string> {
    const response = await fetch(
      `${this.config.baseUrl.replace(/\/+$/, '')}/submissions/?base64_encoded=false&wait=false`,
      {
        method: 'POST',
        headers: this.headers,
        signal: AbortSignal.timeout(JUDGE0_REQUEST_TIMEOUT_MS),
        body: JSON.stringify({
          source_code: sourceCode,
          language_id: this.config.javaLanguageId,
          stdin,
          cpu_time_limit: (limits?.timeLimitMs ?? this.config.timeLimitSeconds * 1000) / 1000,
          memory_limit: limits?.memoryLimitKB ?? this.config.memoryLimitKB,
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`Judge0 submission failed with HTTP ${response.status}`);
    }

    const result = (await response.json()) as Judge0CreateSubmissionResponse;

    if (!result.token) {
      throw new Error('Judge0 did not return a submission token');
    }

    return result.token;
  }

  async getSubmission(token: string): Promise<Judge0SubmissionResponse> {
    const response = await fetch(
      `${this.config.baseUrl.replace(/\/+$/, '')}/submissions/${encodeURIComponent(token)}?base64_encoded=false&fields=stdout,stderr,compile_output,message,time,memory,status`,
      {
        method: 'GET',
        headers: this.headers,
        signal: AbortSignal.timeout(JUDGE0_REQUEST_TIMEOUT_MS),
      },
    );

    if (!response.ok) {
      throw new Error(`Judge0 result request failed with HTTP ${response.status}`);
    }

    return (await response.json()) as Judge0SubmissionResponse;
  }
}
