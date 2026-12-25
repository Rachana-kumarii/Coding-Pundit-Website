import { Suspense } from 'react';

import { ResetPasswordForm } from '@/features/auth';

export function ResetPasswordSection() {
  return (
    <section>
      <h1 className="text-foreground text-3xl font-semibold tracking-tight">Reset your password</h1>
      <p className="text-muted-foreground mt-2">
        Choose a new password for your Coding Pundit account.
      </p>
      <div className="mt-8">
        <Suspense fallback={<p className="text-muted-foreground">Loading reset form...</p>}>
          <ResetPasswordForm />
        </Suspense>
      </div>
    </section>
  );
}
