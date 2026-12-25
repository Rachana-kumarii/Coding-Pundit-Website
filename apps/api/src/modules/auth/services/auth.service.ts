import { createHash, randomBytes, randomUUID } from 'node:crypto';

import argon2 from 'argon2';
import { SignJWT, jwtVerify } from 'jose';
import { z } from 'zod';

import type { CurrentUser, LoginDto, Permission, RegisterDto, StudyYear } from '@pundit/contracts';

import { env } from '@/config';
import {
  ConflictError,
  DATABASE_ERROR_CODES,
  ForbiddenError,
  hasErrorCode,
  UnauthenticatedError,
} from '@/lib/errors';

import {
  createAuthSession,
  createAuthUser,
  deleteAuthSession,
  deleteAuthSessionsByTokenHash,
  findActiveAuthSessionById,
  findAuthSessionByTokenHash,
  findAuthUserByEmail,
  rotateAuthSession,
} from '../repositories/auth.repository';

const ACCESS_TOKEN_TTL = 15 * 60;
const REFRESH_TOKEN_TTL = 30 * 24 * 60 * 60;
const SESSION_EXPIRED_MESSAGE = 'Your session has expired. Please sign in again';
const REFRESH_TOKEN_SEPARATOR = '.';

const accessTokenPayloadSchema = z.object({ sub: z.uuid(), sid: z.uuid() });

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

function createRefreshToken(sessionId: string): string {
  return `${sessionId}${REFRESH_TOKEN_SEPARATOR}${randomBytes(32).toString('base64url')}`;
}

function getSessionIdFromRefreshToken(refreshToken: string): string | undefined {
  return z.uuid().safeParse(refreshToken.split(REFRESH_TOKEN_SEPARATOR)[0]).data;
}

async function createAccessToken(user: AuthUser, sessionId: string): Promise<string> {
  const key = new TextEncoder().encode(env.SESSION_SECRET);

  return new SignJWT({ email: user.email, sid: sessionId })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TOKEN_TTL}s`)
    .sign(key);
}

async function issueSession(user: AuthUser, metadata: { ipAddress?: string; userAgent?: string }) {
  const sessionId = randomUUID();
  const refreshToken = createRefreshToken(sessionId);
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL * 1000);

  await createAuthSession({
    id: sessionId,
    tokenHash: hashToken(refreshToken),
    userId: user.id,
    expiresAt,
    ipAddress: metadata.ipAddress,
    userAgent: metadata.userAgent,
  });

  return {
    user: toCurrentUser(user),
    accessToken: await createAccessToken(user, sessionId),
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
    if (hasErrorCode(error, DATABASE_ERROR_CODES.UNIQUE_VIOLATION)) {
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
  const currentTokenHash = hashToken(rawRefreshToken);
  const session = await findAuthSessionByTokenHash(currentTokenHash);

  if (!session || session.expiresAt <= new Date()) {
    if (session) {
      await deleteAuthSession(session.id);
    }

    throw new UnauthenticatedError(SESSION_EXPIRED_MESSAGE);
  }

  if (session.user.status !== 'ACTIVE') {
    await deleteAuthSession(session.id);
    throw new ForbiddenError('This account is not active');
  }

  const refreshToken = createRefreshToken(session.id);
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL * 1000);

  const isRotated = await rotateAuthSession(session.id, currentTokenHash, {
    tokenHash: hashToken(refreshToken),
    expiresAt,
    lastActiveAt: new Date(),
    ipAddress: metadata.ipAddress,
    userAgent: metadata.userAgent,
  });

  if (!isRotated) {
    throw new UnauthenticatedError(SESSION_EXPIRED_MESSAGE);
  }

  return {
    user: toCurrentUser(session.user),
    accessToken: await createAccessToken(session.user, session.id),
    refreshToken,
  };
}

export async function logoutUser(rawRefreshToken?: string): Promise<void> {
  if (!rawRefreshToken) return;

  const sessionId = getSessionIdFromRefreshToken(rawRefreshToken);

  if (sessionId) {
    await deleteAuthSession(sessionId);
  }

  await deleteAuthSessionsByTokenHash(hashToken(rawRefreshToken));
}

export const AUTH_TOKEN_TTL = {
  access: ACCESS_TOKEN_TTL,
  refresh: REFRESH_TOKEN_TTL,
};

async function verifyAccessToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(env.SESSION_SECRET));

    return accessTokenPayloadSchema.parse(payload);
  } catch {
    return null;
  }
}

export async function getUserIdFromAccessToken(token: string): Promise<string | null> {
  return (await verifyAccessToken(token))?.sub ?? null;
}

export async function getCurrentUserFromAccessToken(token: string) {
  const payload = await verifyAccessToken(token);
  const session = payload && (await findActiveAuthSessionById(payload.sid, payload.sub));

  if (!session) {
    throw new UnauthenticatedError(SESSION_EXPIRED_MESSAGE);
  }

  const { user } = session;

  if (user.status !== 'ACTIVE') {
    throw new ForbiddenError('This account is not active');
  }

  return toCurrentUser(user);
}
