import { ForgotPasswordForm } from '@/features/auth';

export function ForgotPasswordSection() {
  return (
    <section>
      <h1 className="text-foreground text-3xl font-semibold tracking-tight">
        Forgot your password?
      </h1>
      <p className="text-muted-foreground mt-2">
        Enter your registered email and we’ll send you a password reset link.
      </p>
      <div className="mt-8">
        <ForgotPasswordForm />
      </div>
    </section>
  );
}
