import { createHash, randomBytes } from 'node:crypto';

import argon2 from 'argon2';
import { SignJWT, jwtVerify } from 'jose';

import type {
  CurrentUser,
  ForgotPasswordDto,
  LoginDto,
  Permission,
  RegisterDto,
  ResetPasswordDto,
  StudyYear,
} from '@pundit/contracts';

import { env } from '@/config';
import { ConflictError, ForbiddenError, UnauthenticatedError } from '@/lib/errors';

import {
  createAuthSession,
  createAuthUser,
  deleteAuthSession,
  deleteAuthSessionsByTokenHash,
  findAuthSessionByTokenHash,
  findAuthUserByEmail,
  findAuthUserById,
  updateAuthSession,
  createPasswordResetToken,
  findPasswordResetTokenByHash,
  invalidatePasswordResetTokens,
  resetPasswordWithToken,
} from '../repositories/auth.repository';

const ACCESS_TOKEN_TTL = 15 * 60;
const REFRESH_TOKEN_TTL = 30 * 24 * 60 * 60;

type AuthUser = NonNullable<Awaited<ReturnType<typeof findAuthUserByEmail>>>;

function toCurrentUser(user: AuthUser): CurrentUser {
  const roles = user.roles.map(({ role }) => ({
    id: role.id,
    slug: role.slug,
    name: role.name,
    description: role.description,
    isSystem: role.isSystem,
    permissions: role.permissions.map(({ permission }) => permission as Permission),
  }));

  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    avatarUrl: user.avatarUrl,
    rollNumber: user.rollNumber,
    branch: user.branch,
    year: user.year === null ? null : (String(user.year) as StudyYear),
    status: user.status,
    isSuperAdmin: user.isSuperAdmin,
    roles,
    permissions: [...new Set(roles.flatMap((role) => role.permissions))],
  };
}

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

function createRefreshToken(): string {
  return randomBytes(32).toString('base64url');
}

async function createAccessToken(user: AuthUser): Promise<string> {
  const key = new TextEncoder().encode(env.SESSION_SECRET);

  return new SignJWT({ email: user.email })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TOKEN_TTL}s`)
    .sign(key);
}

async function issueSession(user: AuthUser, metadata: { ipAddress?: string; userAgent?: string }) {
  const refreshToken = createRefreshToken();
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL * 1000);

  await createAuthSession({
    tokenHash: hashToken(refreshToken),
    userId: user.id,
    expiresAt,
    ipAddress: metadata.ipAddress,
    userAgent: metadata.userAgent,
  });

  return {
    user: toCurrentUser(user),
    accessToken: await createAccessToken(user),
    refreshToken,
  };
}

export async function registerUser(input: RegisterDto) {
  const email = input.email.trim().toLowerCase();
  const existing = await findAuthUserByEmail(email);

  if (existing) {
    throw new ConflictError('An account with this email already exists');
  }

  const passwordHash = await argon2.hash(input.password, {
    type: argon2.argon2id,
  });

  try {
    const user = await createAuthUser({
      email,
      passwordHash,
      fullName: input.fullName.trim(),
      rollNumber: input.rollNumber.trim().toUpperCase(),
      branch: input.branch,
      year: Number(input.year),
    });

    return toCurrentUser(user);
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
      throw new ConflictError('An account with this email or roll number already exists');
    }

    throw error;
  }
}

export async function loginUser(
  input: LoginDto,
  metadata: { ipAddress?: string; userAgent?: string },
) {
  const user = await findAuthUserByEmail(input.email.trim().toLowerCase());

  if (!user || !(await argon2.verify(user.passwordHash, input.password))) {
    throw new UnauthenticatedError('Invalid email or password');
  }

  if (user.status === 'PENDING') {
    throw new ForbiddenError('Your account is awaiting admin approval');
  }

  if (user.status !== 'ACTIVE') {
    throw new ForbiddenError('This account is not active');
  }

  return issueSession(user, metadata);
}

export async function refreshUserSession(
  rawRefreshToken: string,
  metadata: { ipAddress?: string; userAgent?: string },
) {
  const session = await findAuthSessionByTokenHash(hashToken(rawRefreshToken));

  if (!session || session.expiresAt <= new Date()) {
    if (session) {
      await deleteAuthSession(session.id);
    }

    throw new UnauthenticatedError('Session expired. Please sign in again');
  }

  if (session.user.status !== 'ACTIVE') {
    await deleteAuthSession(session.id);
    throw new ForbiddenError('This account is not active');
  }

  const refreshToken = createRefreshToken();
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL * 1000);

  await updateAuthSession(session.id, {
    tokenHash: hashToken(refreshToken),
    expiresAt,
    lastActiveAt: new Date(),
    ipAddress: metadata.ipAddress,
    userAgent: metadata.userAgent,
  });

  return {
    user: toCurrentUser(session.user),
    accessToken: await createAccessToken(session.user),
    refreshToken,
  };
}

export async function logoutUser(rawRefreshToken?: string): Promise<void> {
  if (!rawRefreshToken) return;

  await deleteAuthSessionsByTokenHash(hashToken(rawRefreshToken));
}

export const AUTH_TOKEN_TTL = {
  access: ACCESS_TOKEN_TTL,
  refresh: REFRESH_TOKEN_TTL,
};

export async function getCurrentUserFromAccessToken(token: string) {
  let userId: string;

  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(env.SESSION_SECRET));

    if (!payload.sub) {
      throw new Error('Missing token subject');
    }

    userId = payload.sub;
  } catch {
    throw new UnauthenticatedError('Invalid or expired access token');
  }

  const user = await findAuthUserById(userId);

  if (!user) {
    throw new UnauthenticatedError('User account not found');
  }

  if (user.status !== 'ACTIVE') {
    throw new ForbiddenError('This account is not active');
  }

  return toCurrentUser(user);
}

const PASSWORD_RESET_TOKEN_TTL = 30 * 60;

export async function requestPasswordReset(input: ForgotPasswordDto): Promise<void> {
  const email = input.email.trim().toLowerCase();
  const user = await findAuthUserByEmail(email);

  if (!user || !env.BREVO_API_KEY) {
    return;
  }

  await invalidatePasswordResetTokens(user.id);

  const rawToken = randomBytes(32).toString('base64url');
  const tokenHash = hashToken(rawToken);

  await createPasswordResetToken({
    tokenHash,
    userId: user.id,
    expiresAt: new Date(Date.now() + PASSWORD_RESET_TOKEN_TTL * 1000),
  });

  const resetUrl = new URL('/reset-password', env.WEB_APP_URL);
  resetUrl.searchParams.set('token', rawToken);

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': env.BREVO_API_KEY,
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify({
      sender: {
        name: env.EMAIL_FROM_NAME,
        email: env.EMAIL_FROM_ADDRESS,
      },
      to: [{ email: user.email }],
      subject: 'Reset your Coding Pundit password',
      textContent: `Use this link to reset your password: ${resetUrl.toString()}\n\nThis link expires in 30 minutes.`,
      htmlContent: `<p>We received a request to reset your Coding Pundit password.</p>
        <p><a href="${resetUrl.toString()}">Reset your password</a></p>
        <p>This link expires in 30 minutes. If you did not request this, ignore this email.</p>`,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Brevo email request failed (${response.status}): ${errorBody}`);
  }
}

export async function resetUserPassword(input: ResetPasswordDto): Promise<void> {
  const tokenHash = hashToken(input.token);
  const resetToken = await findPasswordResetTokenByHash(tokenHash);

  if (!resetToken || resetToken.usedAt || resetToken.expiresAt <= new Date()) {
    throw new UnauthenticatedError('Invalid or expired password reset link');
  }

  const passwordHash = await argon2.hash(input.password, {
    type: argon2.argon2id,
  });

  const updated = await resetPasswordWithToken({
    tokenId: resetToken.id,
    userId: resetToken.userId,
    passwordHash,
  });

  if (!updated) {
    throw new UnauthenticatedError('Invalid or expired password reset link');
  }
}

export const PASSWORD_RESET_TOKEN_TTL_SECONDS = PASSWORD_RESET_TOKEN_TTL;
