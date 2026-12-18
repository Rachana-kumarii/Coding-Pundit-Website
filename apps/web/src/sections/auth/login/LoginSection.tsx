import Link from 'next/link';

import { GoogleAuthButton, LoginForm } from '@/features/auth';

import {
  LOGIN_DESCRIPTION,
  LOGIN_SWITCH_LINK,
  LOGIN_SWITCH_PROMPT,
  LOGIN_TITLE,
} from './LoginSection.constants';

export function LoginSection() {
  return (
    <section>
      <h1 className="text-foreground text-3xl font-semibold tracking-tight">{LOGIN_TITLE}</h1>
      <p className="text-muted-foreground mt-2">{LOGIN_DESCRIPTION}</p>
      <div className="mt-8">
        <GoogleAuthButton />
        <LoginForm />
      </div>
      <p className="text-muted-foreground mt-8 text-center text-sm">
        {LOGIN_SWITCH_PROMPT}{' '}
        <Link href="/signup" className="text-primary font-medium hover:underline">
          {LOGIN_SWITCH_LINK}
        </Link>
      </p>
    </section>
  );
}
