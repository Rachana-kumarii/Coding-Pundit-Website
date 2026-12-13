import { currentUserSchema } from '@pundit/contracts';
import type { CurrentUser, LoginDto, RegisterDto } from '@pundit/contracts';
import { z } from 'zod';

import { ApiRequestError, apiFetch } from '@/lib/api';

export function registerAccount(input: RegisterDto): Promise<CurrentUser> {
  return apiFetch('/auth/register', currentUserSchema, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function loginAccount(input: LoginDto): Promise<CurrentUser> {
  return apiFetch('/auth/login', currentUserSchema, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function getCurrentUser(): Promise<CurrentUser> {
  return apiFetch('/auth/me', currentUserSchema);
}

let refreshPromise: Promise<CurrentUser> | null = null;

export function refreshSession(): Promise<CurrentUser> {
  if (!refreshPromise) {
    refreshPromise = apiFetch('/auth/refresh', currentUserSchema, {
      method: 'POST',
    }).finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}

export function logoutAccount(): Promise<void> {
  return apiFetch('/auth/logout', z.object({ success: z.boolean() }), {
    method: 'POST',
  }).then(() => undefined);
}

export async function getActiveSession(): Promise<CurrentUser | null> {
  try {
    return await getCurrentUser();
  } catch (error) {
    if (!(error instanceof ApiRequestError) || error.status !== 401) return null;

    try {
      return await refreshSession();
    } catch {
      return null;
    }
  }
}
