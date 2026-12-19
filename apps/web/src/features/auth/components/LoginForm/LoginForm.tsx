'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';

import { loginSchema } from '@pundit/contracts/auth';
import { Button, Input } from '@pundit/ui';

import { ApiRequestError } from '@/lib/api';

import { toFieldErrors } from '../../lib/to-field-errors';
import { loginAccount } from '../../lib/auth-api';
import type { FieldErrors } from '../../types/field-errors.types';
import { AuthNotice } from '../AuthNotice';
import { FormField } from '../FormField';

export function LoginForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = loginSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));

    setErrors(result.success ? {} : toFieldErrors(result.error.issues));
    setMessage(null);

    if (!result.success) return;

    setIsPending(true);

    try {
      await loginAccount(result.data);
      router.replace('/');
    } catch (error) {
      setMessage(
        error instanceof ApiRequestError
          ? error.message
          : 'Unable to log in right now. Check your connection and try again.',
      );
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
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
      </FormField>

      <FormField id="password" label="Password" error={errors.password}>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'password-error' : undefined}
        />
      </FormField>

      <div className="-mt-2 flex justify-end">
        <Link href="/forgot-password" className="text-primary text-sm font-medium hover:underline">
          Forgot password?
        </Link>
      </div>

      <Button type="submit" size="lg" className="mt-2 w-full" disabled={isPending}>
        {isPending ? 'Logging in…' : 'Log in'}
      </Button>

      {message && <AuthNotice message={message} tone="error" />}
    </form>
  );
}
