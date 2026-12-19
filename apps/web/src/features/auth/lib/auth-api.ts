import { currentUserSchema } from '@pundit/contracts';
import type { CurrentUser, LoginDto, RegisterDto, UpdateMyProfileInput } from '@pundit/contracts';
import { z } from 'zod';

import { ApiRequestError, apiFetch } from '@/lib/api';

export function registerAccount(input: RegisterDto): Promise<CurrentUser> {
  return apiFetch('/auth/register', currentUserSchema, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

const authMessageSchema = z.object({ message: z.string() });

export function requestPasswordReset(email: string): Promise<{ message: string }> {
  return apiFetch('/auth/forgot-password', authMessageSchema, {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export function resetPassword(token: string, password: string): Promise<{ message: string }> {
  return apiFetch('/auth/reset-password', authMessageSchema, {
    method: 'POST',
    body: JSON.stringify({ token, password }),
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

export function updateMyProfile(input: UpdateMyProfileInput): Promise<CurrentUser> {
  return apiFetch('/users/me', currentUserSchema, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

const avatarSignatureSchema = z.object({
  cloudName: z.string(),
  apiKey: z.string(),
  timestamp: z.number(),
  publicId: z.string(),
  signature: z.string(),
});

export async function uploadProfileAvatar(file: File): Promise<CurrentUser> {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Choose a JPG, PNG, or WebP image.');
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Image size must be 5 MB or less.');
  }

  const signed = await apiFetch('/users/me/avatar/signature', avatarSignatureSchema, {
    method: 'POST',
  });

  const formData = new FormData();
  formData.append('file', file);
  formData.append('api_key', signed.apiKey);
  formData.append('timestamp', String(signed.timestamp));
  formData.append('public_id', signed.publicId);
  formData.append('signature', signed.signature);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${signed.cloudName}/image/upload`, {
    method: 'POST',
    body: formData,
  });

  const result: unknown = await response.json().catch(() => null);
  const uploadResult = result as {
    secure_url?: string;
    error?: { message?: string };
  } | null;

  if (!response.ok || !uploadResult?.secure_url) {
    throw new Error(uploadResult?.error?.message || 'Cloudinary upload failed.');
  }

  return updateMyProfile({ avatarUrl: uploadResult.secure_url });
}
