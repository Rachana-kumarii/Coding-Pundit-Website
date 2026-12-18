import Link from 'next/link';

import { GoogleAuthButton, SignupForm } from '@/features/auth';

import {
  SIGNUP_DESCRIPTION,
  SIGNUP_SWITCH_LINK,
  SIGNUP_SWITCH_PROMPT,
  SIGNUP_TITLE,
} from './SignupSection.constants';

export function SignupSection() {
  return (
    <section>
      <h1 className="text-foreground text-3xl font-semibold tracking-tight">{SIGNUP_TITLE}</h1>
      <p className="text-muted-foreground mt-2">{SIGNUP_DESCRIPTION}</p>
      <div className="mt-8">
        <GoogleAuthButton />
        <SignupForm />
      </div>
      <p className="text-muted-foreground mt-8 text-center text-sm">
        {SIGNUP_SWITCH_PROMPT}{' '}
        <Link href="/login" className="text-primary font-medium hover:underline">
          {SIGNUP_SWITCH_LINK}
        </Link>
      </p>
    </section>
  );
}
