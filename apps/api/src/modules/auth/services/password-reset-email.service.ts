import { env } from '@/config';

import {
  BREVO_EMAIL_URL,
  PASSWORD_RESET_EMAIL_TIMEOUT_MS,
} from '../constants/password-reset.constants';

export function isPasswordResetEmailConfigured(): boolean {
  return Boolean(env.BREVO_API_KEY && env.EMAIL_FROM_ADDRESS);
}

export async function sendPasswordResetEmail(to: string, token: string): Promise<void> {
  if (!env.BREVO_API_KEY || !env.EMAIL_FROM_ADDRESS) {
    throw new Error('Password reset email is not configured');
  }

  const resetUrl = new URL('/reset-password', env.WEB_APP_URL);
  resetUrl.searchParams.set('token', token);

  const response = await fetch(BREVO_EMAIL_URL, {
    method: 'POST',
    headers: {
      'api-key': env.BREVO_API_KEY,
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify({
      sender: { name: env.EMAIL_FROM_NAME, email: env.EMAIL_FROM_ADDRESS },
      to: [{ email: to }],
      subject: 'Reset your Coding Pundit password',
      textContent: `Use this link to reset your password: ${resetUrl.toString()}\n\nThis link expires in 30 minutes. If you did not request this, ignore this email.`,
      htmlContent: `<p>We received a request to reset your Coding Pundit password.</p>
        <p><a href="${resetUrl.toString()}">Reset your password</a></p>
        <p>This link expires in 30 minutes. If you did not request this, ignore this email.</p>`,
    }),
    signal: AbortSignal.timeout(PASSWORD_RESET_EMAIL_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Brevo rejected the password reset email with status ${response.status}`);
  }
}
