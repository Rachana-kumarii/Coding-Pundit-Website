import { apiErrorSchema } from '@pundit/contracts';

import { env } from '../env/env';

import {
  API_VERSION_PREFIX,
  DEFAULT_ERROR_CODE,
  DEFAULT_ERROR_MESSAGE,
  NETWORK_ERROR_CODE,
  NETWORK_ERROR_MESSAGE,
} from './api-client.constants';
import { ApiRequestError } from './api-request.error';

async function toRequestError(response: Response): Promise<ApiRequestError> {
  const errorBody = apiErrorSchema.safeParse(await response.json().catch(() => null));

  if (!errorBody.success) {
    return new ApiRequestError(response.status, DEFAULT_ERROR_CODE, DEFAULT_ERROR_MESSAGE);
  }

  const { code, message, details = [] } = errorBody.data.error;

  return new ApiRequestError(response.status, code, details[0]?.message ?? message, details);
}

export async function sendRequest(path: string, init?: RequestInit): Promise<unknown> {
  const apiUrl =
    typeof window === 'undefined'
      ? `${env.apiBaseUrl}${API_VERSION_PREFIX}${path}`
      : `${API_VERSION_PREFIX}${path}`;
  const headers = new Headers(init?.headers);

  if (init?.body != null && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(apiUrl, {
    ...init,
    headers,
    credentials: 'include',
    cache: 'no-store',
  }).catch((error: unknown) => {
    if (error instanceof TypeError) {
      throw new ApiRequestError(0, NETWORK_ERROR_CODE, NETWORK_ERROR_MESSAGE);
    }

    throw error;
  });

  if (!response.ok) throw await toRequestError(response);

  const responseText = await response.text();

  try {
    return JSON.parse(responseText);
  } catch {
    throw new ApiRequestError(response.status, DEFAULT_ERROR_CODE, DEFAULT_ERROR_MESSAGE);
  }
}
