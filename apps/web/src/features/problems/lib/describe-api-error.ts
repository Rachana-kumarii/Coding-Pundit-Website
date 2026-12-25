import { ApiRequestError } from '@/lib/api';

export function describeApiError(
  error: unknown,
  fallback: string,
  fieldLabels: Record<string, string> = {},
): string {
  if (!(error instanceof ApiRequestError)) return fallback;
  if (error.details.length === 0) return error.message;

  return error.details
    .map(({ field, message }) => {
      const label = fieldLabels[field] ?? fieldLabels[field.split('.')[0] ?? ''];

      return label ? `${label}: ${message}` : message;
    })
    .join('. ');
}
