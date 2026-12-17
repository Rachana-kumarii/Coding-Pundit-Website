import type { ExecutionResult } from '@pundit/contracts/judge';

export function mapJudge0Status(statusId: number): ExecutionResult['status'] {
  switch (statusId) {
    case 1:
      return 'queued';
    case 2:
      return 'processing';
    case 3:
      return 'accepted';
    case 4:
      return 'wrong_answer';
    case 5:
      return 'time_limit_exceeded';
    case 6:
      return 'compilation_error';
    case 7:
    case 8:
    case 9:
    case 10:
    case 11:
    case 12:
      return 'runtime_error';
    case 13:
    case 14:
    default:
      return 'internal_error';
  }
}
