import type { Metadata } from 'next';

import { ForgotPasswordSection } from '@/sections/auth/forgot-password';

export const metadata: Metadata = {
  title: 'Forgot Password',
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordSection />;
}
