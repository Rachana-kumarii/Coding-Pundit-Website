'use client';

import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { Button, buttonVariants } from '@pundit/ui';

import { getActiveSession } from '@/features/auth';
import { describeApiError } from '@/features/problems';
import { ApiRequestError } from '@/lib/api';
import {
  formatEventDate,
  getEventRegistrationStatus,
  registerForEvent,
  type EventRegistrationStatus,
} from '@/features/events';

interface EventRegistrationProps {
  eventId: string;
  compact?: boolean;
  isOpen?: boolean;
}

export function EventRegistration({
  eventId,
  compact = false,
  isOpen = true,
}: EventRegistrationProps) {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [status, setStatus] = useState<EventRegistrationStatus | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadRegistration() {
      try {
        const user = await getActiveSession();

        if (!active) return;
        setAuthenticated(Boolean(user));

        if (!user) return;

        const result = await getEventRegistrationStatus(eventId);
        if (active) setStatus(result);
      } catch {
        if (active) setError('Could not load registration status. Please refresh the page.');
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadRegistration();

    return () => {
      active = false;
    };
  }, [eventId]);

  async function handleRegister() {
    setSubmitting(true);
    setError('');

    try {
      const { registeredAt } = await registerForEvent(eventId);
      setStatus({ isRegistered: true, registeredAt });
    } catch (registerError) {
      if (registerError instanceof ApiRequestError && registerError.status === 401) {
        setAuthenticated(false);
      }

      setError(
        describeApiError(
          registerError,
          'Registration failed. Check your connection and try again.',
        ),
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (compact) {
    return (
      <div>
        {loading ? (
          <Button size="sm" className="w-full" disabled>
            Register
          </Button>
        ) : authenticated === null ? null : !authenticated ? (
          <Link href="/login" className={buttonVariants({ size: 'sm', className: 'w-full' })}>
            Log in to register
          </Link>
        ) : status?.isRegistered ? (
          <p className="text-primary flex h-9 items-center justify-center gap-2 text-sm font-medium">
            <CheckCircle2 className="size-4" />
            You&apos;re registered
          </p>
        ) : (
          <Button size="sm" className="w-full" onClick={handleRegister} disabled={submitting}>
            {submitting ? 'Registering...' : 'Register'}
          </Button>
        )}

        {error && (
          <p role="alert" className="text-destructive mt-2 text-xs">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <section
      id="registration"
      className="border-border bg-muted/30 mt-8 scroll-mt-24 rounded-xl border p-5"
    >
      <h2 className="text-lg font-semibold">Event registration</h2>

      {!isOpen && !status?.isRegistered ? (
        <p className="text-muted-foreground mt-2 text-sm">
          This event is over, so registration is closed.
        </p>
      ) : loading ? (
        <p className="text-muted-foreground mt-2 text-sm">Checking registration status...</p>
      ) : authenticated === null ? null : !authenticated ? (
        <div className="mt-3">
          <p className="text-muted-foreground text-sm">
            Log in with your student account to register for this event.
          </p>
          <a
            href="/login"
            className="bg-primary text-primary-foreground mt-4 inline-flex rounded-lg px-5 py-2.5 text-sm font-semibold hover:opacity-90"
          >
            Login to register
          </a>
        </div>
      ) : status?.isRegistered ? (
        <div className="mt-3">
          <p className="font-medium text-green-600">You are registered for this event.</p>
          {status.registeredAt && (
            <p className="text-muted-foreground mt-1 text-xs">
              Registered on {formatEventDate(status.registeredAt)}
            </p>
          )}
        </div>
      ) : (
        <div className="mt-3">
          <p className="text-muted-foreground text-sm">
            Register using your logged-in student account.
          </p>
          <button
            type="button"
            onClick={handleRegister}
            disabled={submitting}
            className="bg-primary text-primary-foreground mt-4 rounded-lg px-5 py-2.5 text-sm font-semibold hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Registering...' : 'Register for event'}
          </button>
        </div>
      )}

      {isOpen && error && (
        <p role="alert" className="text-destructive mt-3 text-sm">
          {error}
        </p>
      )}
    </section>
  );
}
