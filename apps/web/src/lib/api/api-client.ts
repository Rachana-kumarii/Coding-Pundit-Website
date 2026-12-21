import { z } from 'zod';

import { paginationMetaSchema, successResponseSchema } from '@pundit/contracts';

import { AUTH_PATH_PREFIX } from './api-client.constants';
import { ApiRequestError } from './api-request.error';
import { refreshSession } from './refresh-session';
import { sendRequest } from './send-request';

function canRenewSession(path: string, error: unknown): boolean {
  return (
    typeof window !== 'undefined' &&
    !path.startsWith(AUTH_PATH_PREFIX) &&
    error instanceof ApiRequestError &&
    error.status === 401
  );
}

async function requestWithRenewal(path: string, init?: RequestInit): Promise<unknown> {
  try {
    return await sendRequest(path, init);
  } catch (error) {
    if (!canRenewSession(path, error)) throw error;

    await refreshSession().catch(() => null);

    return sendRequest(path, init);
  }
}

export async function apiFetch<TData>(
  path: string,
  dataSchema: z.ZodType<TData>,
  init?: RequestInit,
): Promise<TData> {
  const body = await requestWithRenewal(path, init);

  return successResponseSchema(dataSchema).parse(body).data;
}

export async function apiFetchPaginated<TItem>(
  path: string,
  itemSchema: z.ZodType<TItem>,
  init?: RequestInit,
): Promise<{
  data: TItem[];
  pagination: z.infer<typeof paginationMetaSchema>;
}> {
  const body = await requestWithRenewal(path, init);

  const schema = z.object({
    data: z.array(itemSchema),
    meta: z.object({ pagination: paginationMetaSchema }),
  });

  const parsed = schema.parse(body);

  return {
    data: parsed.data,
    pagination: parsed.meta.pagination,
  };
}
