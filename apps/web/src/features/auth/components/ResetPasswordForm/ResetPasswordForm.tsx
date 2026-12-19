'use client';

import { type FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

import { resetPasswordSchema } from '@pundit/contracts/auth';
import { Button, buttonVariants, Input } from '@pundit/ui';

import { ApiRequestError } from '@/lib/api';

import {
  INVALID_RESET_LINK_MESSAGE,
  PASSWORD_MISMATCH_MESSAGE,
  PASSWORD_RESET_SUCCESS_PARAM,
} from '../../constants/auth-form.constants';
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
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLinkInvalid, setIsLinkInvalid] = useState(!token);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const values = Object.fromEntries(new FormData(event.currentTarget));
    const result = resetPasswordSchema.safeParse({ token, password: values.password });
    const nextErrors: FieldErrors = result.success ? {} : toFieldErrors(result.error.issues);

    if (values.password !== values.confirmPassword) {
      nextErrors.confirmPassword = PASSWORD_MISMATCH_MESSAGE;
    }

    setErrors(nextErrors);
    setErrorMessage(null);

    if (!result.success || Object.keys(nextErrors).length > 0) return;

    setIsPending(true);

    try {
      await resetPassword(result.data.token, result.data.password);
      router.replace(`/login?${PASSWORD_RESET_SUCCESS_PARAM}=success`);
    } catch (error) {
      setIsPending(false);

      if (error instanceof ApiRequestError && error.status === 401) {
        setIsLinkInvalid(true);
        return;
      }

      setErrorMessage(
        error instanceof ApiRequestError
          ? error.message
          : 'Unable to reset your password. Please try again.',
      );
    }
  }

  if (isLinkInvalid) {
    return (
      <div className="flex flex-col gap-5">
        <AuthNotice message={INVALID_RESET_LINK_MESSAGE} tone="error" />
        <Link
          href="/forgot-password"
          className={buttonVariants({ size: 'lg', className: 'w-full' })}
        >
          Request a new link
        </Link>
      </div>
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

      <FormField id="confirmPassword" label="Confirm password" error={errors.confirmPassword}>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Type it again"
          required
          aria-invalid={Boolean(errors.confirmPassword)}
          aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
        />
      </FormField>

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? 'Resetting…' : 'Reset password'}
      </Button>

      {errorMessage && <AuthNotice message={errorMessage} tone="error" />}

      <p className="text-center text-sm">
        <Link href="/login" className="text-primary font-medium hover:underline">
          Back to login
        </Link>
      </p>
    </form>
  );
}
