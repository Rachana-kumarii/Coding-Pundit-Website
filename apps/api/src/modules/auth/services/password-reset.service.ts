import { createHash, randomBytes } from 'node:crypto';

import argon2 from 'argon2';

import type { ForgotPasswordDto, ResetPasswordDto } from '@pundit/contracts';

import { ServiceUnavailableError, UnauthenticatedError } from '@/lib/errors';

import {
  PASSWORD_RESET_LIMIT,
  PASSWORD_RESET_LIMIT_WINDOW_MS,
  PASSWORD_RESET_TOKEN_TTL_MS,
} from '../constants/password-reset.constants';
import { findAuthUserByEmail } from '../repositories/auth.repository';
import {
  createPasswordResetTokenWithinLimit,
  deletePasswordResetToken,
  findPasswordResetTokenByHash,
  resetPasswordWithToken,
} from '../repositories/password-reset.repository';
import {
  isPasswordResetEmailConfigured,
  sendPasswordResetEmail,
} from './password-reset-email.service';

const INVALID_LINK_MESSAGE = 'This reset link is invalid or has expired';

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

export function assertPasswordResetAvailable(): void {
  if (!isPasswordResetEmailConfigured()) {
    throw new ServiceUnavailableError(
      'Password reset is not available right now. Please contact the club.',
    );
  }
}

export async function requestPasswordReset(input: ForgotPasswordDto): Promise<void> {
  const user = await findAuthUserByEmail(input.email.trim().toLowerCase());

  if (!user) return;

  const token = randomBytes(32).toString('base64url');
  const now = Date.now();
  const created = await createPasswordResetTokenWithinLimit({
    tokenHash: hashToken(token),
    userId: user.id,
    expiresAt: new Date(now + PASSWORD_RESET_TOKEN_TTL_MS),
    limit: PASSWORD_RESET_LIMIT,
    since: new Date(now - PASSWORD_RESET_LIMIT_WINDOW_MS),
  });

  if (!created) return;

  try {
    await sendPasswordResetEmail(user.email, token);
  } catch (error) {
    await deletePasswordResetToken(created.id);
    throw error;
  }
}

export async function resetUserPassword(input: ResetPasswordDto): Promise<void> {
  const resetToken = await findPasswordResetTokenByHash(hashToken(input.token));

  if (!resetToken || resetToken.usedAt || resetToken.expiresAt <= new Date()) {
    throw new UnauthenticatedError(INVALID_LINK_MESSAGE);
  }

  const passwordHash = await argon2.hash(input.password, { type: argon2.argon2id });
  const isUpdated = await resetPasswordWithToken({
    tokenId: resetToken.id,
    userId: resetToken.userId,
    passwordHash,
  });

  if (!isUpdated) {
    throw new UnauthenticatedError(INVALID_LINK_MESSAGE);
  }
}
