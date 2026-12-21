import { currentUserSchema, successResponseSchema } from '@pundit/contracts';
import type { CurrentUser } from '@pundit/contracts';

import { sendRequest } from './send-request';

let refreshPromise: Promise<CurrentUser> | null = null;

export function refreshSession(): Promise<CurrentUser> {
  if (!refreshPromise) {
    refreshPromise = sendRequest('/auth/refresh', { method: 'POST' })
      .then((body) => successResponseSchema(currentUserSchema).parse(body).data)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
