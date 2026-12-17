import type { Metadata } from 'next';

import { SignupSection } from '@/sections/auth/signup';

export const metadata: Metadata = {
  title: 'Join the club',
};

export default function SignupPage() {
  return <SignupSection />;
}
