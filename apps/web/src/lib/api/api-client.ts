import type { z } from 'zod';

import { apiErrorSchema, successResponseSchema } from '@pundit/contracts';

import { env } from '../env/env';

import {
  API_VERSION_PREFIX,
  DEFAULT_ERROR_CODE,
  DEFAULT_ERROR_MESSAGE,
} from './api-client.constants';
import { ApiRequestError } from './api-request.error';

export async function apiFetch<TData>(
  path: string,
  dataSchema: z.ZodType<TData>,
  init?: RequestInit,
): Promise<TData> {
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
  });

  if (!response.ok) {
    const errorBody = apiErrorSchema.safeParse(await response.json().catch(() => null));

    throw new ApiRequestError(
      response.status,
      errorBody.success ? errorBody.data.error.code : DEFAULT_ERROR_CODE,
      errorBody.success ? errorBody.data.error.message : DEFAULT_ERROR_MESSAGE,
    );
  }

  const responseText = await response.text();

  let responseBody: unknown;

  try {
    responseBody = JSON.parse(responseText);
  } catch {
    throw new ApiRequestError(response.status, DEFAULT_ERROR_CODE, DEFAULT_ERROR_MESSAGE);
  }

  return successResponseSchema(dataSchema).parse(responseBody).data;
}
