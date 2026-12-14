'use client';

import { AlertCircle, RefreshCw } from 'lucide-react';

interface EventsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function EventsError({ reset }: EventsErrorProps) {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center px-5 text-center">
      <div className="bg-destructive/10 text-destructive mb-5 flex size-12 items-center justify-center rounded-full">
        <AlertCircle className="size-6" />
      </div>

      <h2 className="text-foreground text-xl font-semibold tracking-tight">
        Unable to load events
      </h2>

      <p className="text-muted-foreground mt-2 max-w-md text-sm leading-6">
        Something went wrong while loading events. Please try again.
      </p>

      <button
        type="button"
        onClick={reset}
        className="bg-primary text-primary-foreground mt-6 inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-opacity hover:opacity-90"
      >
        <RefreshCw className="size-4" />
        Try again
      </button>
    </main>
  );
}
