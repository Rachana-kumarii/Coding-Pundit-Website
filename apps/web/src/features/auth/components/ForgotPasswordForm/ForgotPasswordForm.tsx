'use client';

import { type FormEvent, useState } from 'react';
import Link from 'next/link';

import { forgotPasswordSchema } from '@pundit/contracts/auth';
import { Button, Input } from '@pundit/ui';

import { ApiRequestError } from '@/lib/api';

import { requestPasswordReset } from '../../lib/auth-api';
import { toFieldErrors } from '../../lib/to-field-errors';
import type { FieldErrors } from '../../types/field-errors.types';
import { AuthNotice } from '../AuthNotice';
import { FormField } from '../FormField';

export function ForgotPasswordForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<{ message: string; tone: 'info' | 'error' } | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const result = forgotPasswordSchema.safeParse(Object.fromEntries(new FormData(form)));

    setErrors(result.success ? {} : toFieldErrors(result.error.issues));
    setNotice(null);

    if (!result.success) return;

    setIsPending(true);

    try {
      const response = await requestPasswordReset(result.data.email);
      setNotice({ message: response.message, tone: 'info' });
    } catch (error) {
      setNotice({
        message:
          error instanceof ApiRequestError
            ? error.message
            : 'Unable to process your request. Please try again.',
        tone: 'error',
      });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <FormField id="email" label="Email" error={errors.email}>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@nitap.ac.in"
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
      </FormField>

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? 'Sending…' : 'Send reset link'}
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
