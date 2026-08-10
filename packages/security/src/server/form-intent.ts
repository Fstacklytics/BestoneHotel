import { randomUUID } from 'node:crypto';
import { fromBase64Url, toBase64Url } from './base64url';
import { createBase64UrlHmac, verifyBase64UrlHmac, type HmacKeyMaterial } from './hmac';

export interface FormIntentPayload {
  nonce: string;
  issuedAt: number;
  expiresAt: number;
  routeContext: string;
  propertySlug?: string;
  roomSlug?: string;
  sessionHash?: string;
}

export interface CreateFormIntentInput {
  routeContext: string;
  ttlMs: number;
  propertySlug?: string;
  roomSlug?: string;
  sessionHash?: string;
}

export type VerifyFormIntentResult =
  | { ok: true; payload: FormIntentPayload }
  | { ok: false; reason: 'malformed' | 'invalid_signature' | 'expired' | 'not_yet_valid' };

export function createSignedFormIntent(
  input: CreateFormIntentInput,
  keyMaterial: HmacKeyMaterial,
): string {
  const issuedAt = Date.now();
  const payload: FormIntentPayload = {
    nonce: randomUUID(),
    issuedAt,
    expiresAt: issuedAt + input.ttlMs,
    routeContext: input.routeContext,
    ...(input.propertySlug ? { propertySlug: input.propertySlug } : {}),
    ...(input.roomSlug ? { roomSlug: input.roomSlug } : {}),
    ...(input.sessionHash ? { sessionHash: input.sessionHash } : {}),
  };

  const encodedPayload = toBase64Url(Buffer.from(JSON.stringify(payload), 'utf8'));
  const signature = createBase64UrlHmac(encodedPayload, keyMaterial);

  return `${encodedPayload}.${signature}`;
}

export function verifySignedFormIntent(
  token: string,
  keyMaterial: HmacKeyMaterial,
  now = Date.now(),
): VerifyFormIntentResult {
  const [encodedPayload, signature, unexpectedPart] = token.split('.');

  if (!encodedPayload || !signature || unexpectedPart !== undefined) {
    return { ok: false, reason: 'malformed' };
  }

  if (!verifyBase64UrlHmac(encodedPayload, signature, keyMaterial)) {
    return { ok: false, reason: 'invalid_signature' };
  }

  try {
    const payload = JSON.parse(fromBase64Url(encodedPayload).toString('utf8')) as FormIntentPayload;

    if (payload.issuedAt > now + 30_000) {
      return { ok: false, reason: 'not_yet_valid' };
    }

    if (payload.expiresAt < now) {
      return { ok: false, reason: 'expired' };
    }

    return { ok: true, payload };
  } catch {
    return { ok: false, reason: 'malformed' };
  }
}
