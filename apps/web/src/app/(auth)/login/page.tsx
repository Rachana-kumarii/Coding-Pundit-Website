import type { Metadata } from 'next';

import { LoginSection } from '@/sections/auth/login';

export const metadata: Metadata = {
  title: 'Log in',
};

export default function LoginPage() {
  return <LoginSection />;
}
