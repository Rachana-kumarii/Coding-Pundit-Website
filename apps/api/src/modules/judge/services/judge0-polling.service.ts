import type { Judge0Config } from '../interfaces';
import type { Judge0Client, Judge0SubmissionResponse } from '../providers/judge0/judge0.client';

export class Judge0PollingService {
  constructor(
    private readonly client: Judge0Client,
    private readonly config: Pick<Judge0Config, 'pollingIntervalMs' | 'pollingTimeoutMs'>,
  ) {}

  async waitForResult(token: string, timeLimitMs = 0): Promise<Judge0SubmissionResponse> {
    const timeoutAt = Date.now() + timeLimitMs + this.config.pollingTimeoutMs;

    while (Date.now() < timeoutAt) {
      const result = await this.client.getSubmission(token);

      if (result.status.id !== 1 && result.status.id !== 2) {
        return result;
      }

      const remainingTime = timeoutAt - Date.now();

      if (remainingTime <= 0) {
        break;
      }

      await new Promise((resolve) =>
        setTimeout(resolve, Math.min(this.config.pollingIntervalMs, remainingTime)),
      );
    }

    throw new Error('Judge0 execution polling timed out');
  }
}
