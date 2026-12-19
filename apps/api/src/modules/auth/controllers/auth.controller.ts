import type { FastifyInstance, FastifyReply } from 'fastify';
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from '@pundit/contracts';
import { env } from '@/config';
import { UnauthenticatedError } from '@/lib/errors';
import { ok, API_VERSION_PREFIX } from '@/lib/http';

import {
  AUTH_TOKEN_TTL,
  getCurrentUserFromAccessToken,
  loginUser,
  logoutUser,
  refreshUserSession,
  registerUser,
} from '../services/auth.service';
import {
  assertPasswordResetAvailable,
  requestPasswordReset,
  resetUserPassword,
} from '../services/password-reset.service';

const ACCESS_COOKIE = 'pundit_access';
const REFRESH_COOKIE = 'pundit_refresh';

const cookieBaseOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
};

function setAuthCookies(
  reply: FastifyReply,
  tokens: { accessToken: string; refreshToken: string },
): void {
  reply.setCookie(ACCESS_COOKIE, tokens.accessToken, {
    ...cookieBaseOptions,
    path: API_VERSION_PREFIX,
    maxAge: AUTH_TOKEN_TTL.access,
  });

  reply.setCookie(REFRESH_COOKIE, tokens.refreshToken, {
    ...cookieBaseOptions,
    path: `${API_VERSION_PREFIX}/auth`,
    maxAge: AUTH_TOKEN_TTL.refresh,
  });
}

function clearAuthCookies(reply: FastifyReply): void {
  reply.clearCookie(ACCESS_COOKIE, {
    ...cookieBaseOptions,
    path: API_VERSION_PREFIX,
  });

  reply.clearCookie(REFRESH_COOKIE, {
    ...cookieBaseOptions,
    path: `${API_VERSION_PREFIX}/auth`,
  });
}

export async function authController(app: FastifyInstance): Promise<void> {
  app.post('/auth/forgot-password', async (request, reply) => {
    const input = forgotPasswordSchema.parse(request.body);

    assertPasswordResetAvailable();

    void requestPasswordReset(input).catch((error: unknown) => {
      request.log.error({ err: error }, 'Password reset request failed');
    });

    return reply.send(
      ok({
        message: 'If an account exists with this email, a reset link is on its way.',
      }),
    );
  });

  app.post('/auth/reset-password', async (request, reply) => {
    const input = resetPasswordSchema.parse(request.body);

    await resetUserPassword(input);

    clearAuthCookies(reply);

    return reply.send(ok({ message: 'Password reset successfully. Please sign in again.' }));
  });

  app.post('/auth/register', async (request, reply) => {
    const input = registerSchema.parse(request.body);
    const user = await registerUser(input);

    return reply.code(201).send(ok(user));
  });

  app.post('/auth/login', async (request, reply) => {
    const input = loginSchema.parse(request.body);

    const result = await loginUser(input, {
      ipAddress: request.ip,
      userAgent: request.headers['user-agent'],
    });

    setAuthCookies(reply, result);

    return reply.send(ok(result.user));
  });

  app.post('/auth/refresh', async (request, reply) => {
    const refreshToken = request.cookies[REFRESH_COOKIE];

    if (!refreshToken) {
      throw new UnauthenticatedError('Refresh token is missing');
    }

    const result = await refreshUserSession(refreshToken, {
      ipAddress: request.ip,
      userAgent: request.headers['user-agent'],
    });

    setAuthCookies(reply, result);

    return reply.send(ok(result.user));
  });

  app.get('/auth/me', async (request, reply) => {
    const accessToken = request.cookies[ACCESS_COOKIE];

    if (!accessToken) {
      throw new UnauthenticatedError('Access token is missing');
    }

    const user = await getCurrentUserFromAccessToken(accessToken);

    return reply.send(ok(user));
  });

  app.post('/auth/logout', async (request, reply) => {
    await logoutUser(request.cookies[REFRESH_COOKIE]);
    clearAuthCookies(reply);

    return reply.send(ok({ success: true }));
  });
}
