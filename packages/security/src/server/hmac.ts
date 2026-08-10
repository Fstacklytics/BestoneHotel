import { createHmac, timingSafeEqual } from 'node:crypto';
import { fromBase64Url, toBase64Url } from './base64url';

export interface HmacKeyMaterial {
  keyBase64: string;
}

export function normalizeForHmac(value: string): string {
  return value.trim().toLowerCase().normalize('NFKC');
}

export function createSha256Hmac(value: string, keyMaterial: HmacKeyMaterial): string {
  const key = Buffer.from(keyMaterial.keyBase64, 'base64');
  return createHmac('sha256', key).update(value, 'utf8').digest('hex');
}

export function createBase64UrlHmac(value: string, keyMaterial: HmacKeyMaterial): string {
  const key = Buffer.from(keyMaterial.keyBase64, 'base64');
  return toBase64Url(createHmac('sha256', key).update(value, 'utf8').digest());
}

export function verifyBase64UrlHmac(
  value: string,
  signature: string,
  keyMaterial: HmacKeyMaterial,
): boolean {
  const expected = fromBase64Url(createBase64UrlHmac(value, keyMaterial));
  const actual = fromBase64Url(signature);

  if (expected.length !== actual.length) {
    return false;
  }

  return timingSafeEqual(expected, actual);
}
