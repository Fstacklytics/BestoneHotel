import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { parseServerEnvironment } from '@bestone/config';
import {
  createCsrfTokenPair,
  createSignedFormIntent,
  verifySignedFormIntent,
} from '@bestone/security/server';
import { createHoneypotFieldName } from '@/lib/server/inquiry-form-security';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function requireSecret(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`${name} is not configured.`);
  }

  return value;
}

export function GET(request: NextRequest) {
  try {
    const env = parseServerEnvironment(process.env);
    const csrfSecret = requireSecret(env.CSRF_HMAC_SECRET_BASE64, 'CSRF_HMAC_SECRET_BASE64');
    const formIntentSecret = requireSecret(
      env.FORM_INTENT_HMAC_SECRET_BASE64,
      'FORM_INTENT_HMAC_SECRET_BASE64',
    );

    const propertySlug = request.nextUrl.searchParams.get('propertySlug') ?? undefined;
    const roomSlug = request.nextUrl.searchParams.get('roomSlug') ?? undefined;
    const csrf = createCsrfTokenPair({ keyBase64: csrfSecret });
    const formIntent = createSignedFormIntent(
      {
        routeContext: 'inquiry',
        ttlMs: 20 * 60 * 1000,
        ...(propertySlug ? { propertySlug } : {}),
        ...(roomSlug ? { roomSlug } : {}),
      },
      { keyBase64: formIntentSecret },
    );
    const verifiedIntent = verifySignedFormIntent(formIntent, { keyBase64: formIntentSecret });

    if (!verifiedIntent.ok) {
      return NextResponse.json({ error: 'Could not create secure form intent.' }, { status: 500 });
    }

    const honeypotFieldName = createHoneypotFieldName(verifiedIntent.payload, {
      keyBase64: formIntentSecret,
    });

    const response = NextResponse.json({
      csrfToken: csrf.formToken,
      formIntent,
      honeypotFieldName,
      expiresAt: verifiedIntent.payload.expiresAt,
    });

    response.cookies.set('bestone.csrf', csrf.cookieToken, {
      httpOnly: true,
      sameSite: 'strict',
      secure: env.NEXT_PUBLIC_APP_ENV === 'production',
      path: '/',
      maxAge: 20 * 60,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: 'Secure inquiry form is not configured for this environment.' },
      { status: 503 },
    );
  }
}
