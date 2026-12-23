import type { Metadata } from 'next';

import { ResetPasswordSection } from '@/sections/auth/reset-password';

export const metadata: Metadata = {
  title: 'Reset Password',
};

export default function ResetPasswordPage() {
  return <ResetPasswordSection />;
}
