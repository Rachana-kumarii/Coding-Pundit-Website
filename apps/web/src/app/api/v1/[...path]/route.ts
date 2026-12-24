import { MAX_BULK_REQUEST_SIZE_BYTES } from '@pundit/contracts';

import { API_VERSION_PREFIX } from '@/lib/api/api-client.constants';
import { env } from '@/lib/env';

export const runtime = 'nodejs';

const AUTH_ENDPOINT_METHODS = new Map<string, readonly string[]>([
  ['auth/register', ['POST']],
  ['auth/login', ['POST']],
  ['auth/refresh', ['POST']],
  ['auth/me', ['GET']],
  ['auth/logout', ['POST']],
  ['auth/forgot-password', ['POST']],
  ['auth/reset-password', ['POST']],
]);

const MAX_REQUEST_BYTES = 1_000_000;
const FORWARDED_REQUEST_HEADERS = ['accept', 'content-type', 'cookie', 'user-agent'];

interface AuthRouteContext {
  params: Promise<{ path: string[] }>;
}

function failure(
  message: string,
  status: number,
  code: 'FORBIDDEN' | 'INTERNAL_ERROR' | 'NOT_FOUND' | 'VALIDATION_ERROR' = 'INTERNAL_ERROR',
): Response {
  return Response.json(
    { error: { code, message }, requestId: 'web-proxy' },
    { status, headers: { 'Cache-Control': 'no-store' } },
  );
}

async function forwardAuthRequest(request: Request, context: AuthRouteContext): Promise<Response> {
  const { path } = await context.params;
  const endpoint = path.join('/');
  const allowedMethods = AUTH_ENDPOINT_METHODS.get(endpoint);
  const isAvatarSignature = request.method === 'POST' && endpoint === 'users/me/avatar/signature';

  const isSelfProfileUpdate = request.method === 'PATCH' && endpoint === 'users/me';

  const isPublicEventRead =
    request.method === 'GET' &&
    (endpoint === 'events' ||
      (endpoint.startsWith('events/') &&
        endpoint.split('/').length === 2 &&
        endpoint !== 'events/admin'));

  const isAdminProblemRead = request.method === 'GET' && endpoint === 'problems/admin';

  const isAdminEventRead = request.method === 'GET' && endpoint === 'events/admin';

  const isPublicProblemRead =
    request.method === 'GET' &&
    (endpoint === 'problems' ||
      (endpoint.startsWith('problems/') &&
        endpoint.split('/').length === 2 &&
        endpoint !== 'problems/admin'));

  const isUserProgressRead = request.method === 'GET' && endpoint === 'submissions/progress';

  const isSubmissionHistoryRead = request.method === 'GET' && endpoint === 'submissions';

  const isSubmissionStatsRead = request.method === 'GET' && endpoint === 'submissions/stats';

  const isSubmissionDetailRead =
    request.method === 'GET' &&
    /^submissions\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(endpoint);

  const isProblemCreate = request.method === 'POST' && endpoint === 'problems';

  const isProblemBulkCreate = request.method === 'POST' && endpoint === 'problems/bulk';

  const isEventCreate = request.method === 'POST' && endpoint === 'events';

  const isSubmissionCreate = request.method === 'POST' && endpoint === 'submissions';

  const isJudgeRun = request.method === 'POST' && endpoint === 'judge/run';

  const isProblemMutation =
    ['PATCH', 'DELETE'].includes(request.method) &&
    /^problems\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(endpoint);

  const isEventMutation =
    ['PATCH', 'DELETE'].includes(request.method) &&
    /^events\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(endpoint);

  const isEventRegistrationRead =
    request.method === 'GET' &&
    /^events\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/registration$/i.test(
      endpoint,
    );

  const isEventAttendeesRead =
    request.method === 'GET' &&
    /^events\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/registrations$/i.test(
      endpoint,
    );

  const isEventRegistrationCreate =
    request.method === 'POST' &&
    /^events\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/register$/i.test(
      endpoint,
    );

  if (
    !allowedMethods &&
    !isAvatarSignature &&
    !isSelfProfileUpdate &&
    !isPublicEventRead &&
    !isPublicProblemRead &&
    !isAdminProblemRead &&
    !isAdminEventRead &&
    !isUserProgressRead &&
    !isSubmissionHistoryRead &&
    !isSubmissionStatsRead &&
    !isSubmissionDetailRead &&
    !isProblemCreate &&
    !isProblemBulkCreate &&
    !isEventCreate &&
    !isSubmissionCreate &&
    !isJudgeRun &&
    !isProblemMutation &&
    !isEventMutation &&
    !isEventRegistrationRead &&
    !isEventAttendeesRead &&
    !isEventRegistrationCreate
  ) {
    return failure('This API endpoint is not available through the website.', 404, 'NOT_FOUND');
  }

  if (allowedMethods && !allowedMethods.includes(request.method)) {
    return failure(
      'This method is not available for the requested endpoint.',
      405,
      'VALIDATION_ERROR',
    );
  }

  const requestOrigin = new URL(request.url).origin;
  const originHeader = request.headers.get('origin');

  if (['POST', 'PATCH', 'DELETE'].includes(request.method) && originHeader !== requestOrigin) {
    return failure('This request could not be verified.', 403, 'FORBIDDEN');
  }

  const headers = new Headers();

  for (const name of FORWARDED_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  try {
    let body: ArrayBuffer | undefined;

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      const maxRequestBytes = isProblemBulkCreate ? MAX_BULK_REQUEST_SIZE_BYTES : MAX_REQUEST_BYTES;
      const declaredLength = Number(request.headers.get('content-length') ?? 0);

      if (declaredLength > maxRequestBytes) {
        return failure('The request is too large.', 413, 'VALIDATION_ERROR');
      }

      body = await request.arrayBuffer();

      if (body.byteLength > maxRequestBytes) {
        return failure('The request is too large.', 413, 'VALIDATION_ERROR');
      }
    }

    const incomingUrl = new URL(request.url);
    const upstreamPath = path.map(encodeURIComponent).join('/');
    const upstreamUrl = new URL(
      `${API_VERSION_PREFIX}/${upstreamPath}${incomingUrl.search}`,
      env.apiBaseUrl,
    );
    const upstream = await fetch(upstreamUrl, {
      method: request.method,
      headers,
      body,
      cache: 'no-store',
      redirect: 'manual',
      signal: request.signal,
    });
    const responseHeaders = new Headers({ 'Cache-Control': 'no-store' });
    const contentType = upstream.headers.get('content-type');

    if (contentType) responseHeaders.set('content-type', contentType);

    for (const cookie of upstream.headers.getSetCookie()) {
      responseHeaders.append('set-cookie', cookie);
    }

    return new Response(upstream.status === 204 ? null : upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch {
    return failure('The service is temporarily unavailable. Please try again.', 502);
  }
}

export async function GET(request: Request, context: AuthRouteContext): Promise<Response> {
  return forwardAuthRequest(request, context);
}

export async function POST(request: Request, context: AuthRouteContext): Promise<Response> {
  return forwardAuthRequest(request, context);
}

export async function PATCH(request: Request, context: AuthRouteContext): Promise<Response> {
  return forwardAuthRequest(request, context);
}

export async function DELETE(request: Request, context: AuthRouteContext): Promise<Response> {
  return forwardAuthRequest(request, context);
}
