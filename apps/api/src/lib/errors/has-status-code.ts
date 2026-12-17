import type { WithStatusCode } from './error.interface';

export function hasStatusCode(error: unknown): error is WithStatusCode {
  return typeof error === 'object' && error !== null && 'statusCode' in error;
}
