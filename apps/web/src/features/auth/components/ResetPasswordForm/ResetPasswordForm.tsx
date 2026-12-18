'use client';

import { type FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

import { resetPasswordSchema } from '@pundit/contracts/auth';
import { Button, Input } from '@pundit/ui';

import { ApiRequestError } from '@/lib/api';

import { resetPassword } from '../../lib/auth-api';
import { toFieldErrors } from '../../lib/to-field-errors';
import type { FieldErrors } from '../../types/field-errors.types';
import { AuthNotice } from '../AuthNotice';
import { FormField } from '../FormField';

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token') ?? '';

  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<{ message: string; tone: 'info' | 'error' } | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const result = resetPasswordSchema.safeParse({
      token,
      password: new FormData(form).get('password'),
    });

    setErrors(result.success ? {} : toFieldErrors(result.error.issues));
    setNotice(null);

    if (!result.success) return;

    setIsPending(true);

    try {
      const response = await resetPassword(result.data.token, result.data.password);
      setNotice({ message: response.message, tone: 'info' });
      form.reset();
      router.replace('/login?password-reset=success');
    } catch (error) {
      setNotice({
        message:
          error instanceof ApiRequestError
            ? error.message
            : 'Unable to reset your password. Please try again.',
        tone: 'error',
      });
    } finally {
      setIsPending(false);
    }
  }

  if (!token) {
    return (
      <AuthNotice
        message="This password reset link is invalid or incomplete. Request a new reset link."
        tone="error"
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <FormField id="password" label="New password" error={errors.password}>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Enter new password"
          required
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'password-error' : undefined}
        />
      </FormField>

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? 'Resetting…' : 'Reset password'}
      </Button>

      {notice && <AuthNotice message={notice.message} tone={notice.tone} />}

      <p className="text-center text-sm">
        <Link href="/login" className="text-primary font-medium hover:underline">
          Back to login
        </Link>
      </p>
    </form>
  );
}
