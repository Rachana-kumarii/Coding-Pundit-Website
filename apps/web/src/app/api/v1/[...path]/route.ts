import { API_VERSION_PREFIX } from '@/lib/api/api-client.constants';
import { env } from '@/lib/env';

export const runtime = 'nodejs';

const AUTH_ENDPOINT_METHODS: Record<string, readonly string[]> = {
  'auth/register': ['POST'],
  'auth/login': ['POST'],
  'auth/refresh': ['POST'],
  'auth/me': ['GET'],
  'auth/logout': ['POST'],
};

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
  const allowedMethods = AUTH_ENDPOINT_METHODS[endpoint];

  if (!allowedMethods || !Object.prototype.hasOwnProperty.call(AUTH_ENDPOINT_METHODS, endpoint)) {
    return failure('This API endpoint is not available through the website.', 404, 'NOT_FOUND');
  }

  if (!allowedMethods.includes(request.method)) {
    return failure(
      'This method is not available for the requested endpoint.',
      405,
      'VALIDATION_ERROR',
    );
  }

  const requestOrigin = new URL(request.url).origin;
  const originHeader = request.headers.get('origin');

  if (request.method === 'POST' && originHeader !== requestOrigin) {
    return failure('This request could not be verified.', 403, 'FORBIDDEN');
  }

  const headers = new Headers();

  for (const name of FORWARDED_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  let body: ArrayBuffer | undefined;

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    const declaredLength = Number(request.headers.get('content-length') ?? 0);

    if (declaredLength > MAX_REQUEST_BYTES) {
      return failure('The request is too large.', 413, 'VALIDATION_ERROR');
    }

    body = await request.arrayBuffer();

    if (body.byteLength > MAX_REQUEST_BYTES) {
      return failure('The request is too large.', 413, 'VALIDATION_ERROR');
    }
  }

  try {
    const incomingUrl = new URL(request.url);
    const upstreamUrl = new URL(
      `${API_VERSION_PREFIX}/${endpoint}${incomingUrl.search}`,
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
    return failure('The authentication service is temporarily unavailable.', 502);
  }
}

export async function GET(request: Request, context: AuthRouteContext): Promise<Response> {
  return forwardAuthRequest(request, context);
}

export async function POST(request: Request, context: AuthRouteContext): Promise<Response> {
  return forwardAuthRequest(request, context);
}
