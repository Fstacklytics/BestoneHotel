import type { NextRequest } from 'next/server';

export function getClientIpAddress(request: NextRequest): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0]?.trim() || '0.0.0.0';
  }

  return request.headers.get('x-real-ip') ?? '0.0.0.0';
}

export function getRequestOrigin(request: NextRequest): string | null {
  return request.headers.get('origin') ?? request.headers.get('referer');
}

export function isAllowedOrigin(request: NextRequest, allowedOrigins: string[]): boolean {
  const origin = getRequestOrigin(request);

  if (!origin) {
    return true;
  }

  try {
    const parsedOrigin = new URL(origin);
    return allowedOrigins.some((allowed) => {
      try {
        const parsedAllowed = new URL(allowed);
        return parsedOrigin.origin === parsedAllowed.origin;
      } catch {
        return false;
      }
    });
  } catch {
    return false;
  }
}
